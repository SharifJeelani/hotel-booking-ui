import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FooterWidget } from '../../landing/components/footerwidget';
import { TopbarWidget } from '../../landing/components/topbarwidget.component';
import { CardModule } from 'primeng/card';
import { CheckboxModule } from 'primeng/checkbox';
import { FormsModule, NgForm } from '@angular/forms';
import { RadioButtonModule } from 'primeng/radiobutton';
import { CalendarModule } from 'primeng/calendar';
import { InputNumberModule } from 'primeng/inputnumber';
import { ButtonModule } from 'primeng/button';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { BookingResultsService } from '../../../services/booking-results.service';

@Component({
  standalone: true,
  imports: [
    CommonModule,
    FooterWidget,
    FormsModule,
    TopbarWidget,
    CardModule,
    CheckboxModule,
    RadioButtonModule,
    CalendarModule,
    InputNumberModule,
    ButtonModule,
    FormsModule, ToastModule,
  ],
  selector: 'app-booking-results',
  templateUrl: './booking-results.component.html',
  styleUrls: ['./booking-results.component.scss'],
  providers: [MessageService],
})
export class BookingResultsComponent implements OnInit {
  checkIn: Date = new Date();
  checkOut: Date = new Date();
  adults: number = 1;
  children: number = 0;

  isEditingBookingDetails: boolean = false;
  tempCheckIn: Date = new Date();
  tempCheckOut: Date = new Date();
  tempAdults: number = 1;
  tempChildren: number = 0;

  minDate: Date = new Date();

  nights: number = 0;
  totalPrice: number = 0;
  isAvailable: boolean = false;
  isLoading: boolean = true;

  showPriceBreakdown: boolean = false;
  finalPrice: number = 0;

  selectedRoom: any = null;
  reservationSummaryText: string = '';
  rooms: any[] = [];
  extras: any[] = [];

  showGuestDetailsForm: boolean = false;
  isSubmit: boolean = false;

  guest = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address1: '',
    address2: '',
    city: '',
    state: '',
    zip: '',
    country: '',
    message: ''
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private messageService: MessageService,
    private bookingService: BookingResultsService
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      if (params['checkIn']) {
        this.checkIn = new Date(params['checkIn']);
        this.tempCheckIn = new Date(params['checkIn']);
      }
      if (params['checkOut']) {
        this.checkOut = new Date(params['checkOut']);
        this.tempCheckOut = new Date(params['checkOut']);
      }
      this.adults = +params['adults'] || 1;
      this.tempAdults = this.adults;

      this.children = +params['children'] || 0;
      this.tempChildren = this.children;

      this.calculateNights();
      this.checkAvailability();
    });
  }

  calculateNights() {
    const checkInTime = this.checkIn.getTime();
    const checkOutTime = this.checkOut.getTime();
    const msPerDay = 1000 * 60 * 60 * 24;
    this.nights = Math.max(1, Math.floor((checkOutTime - checkInTime) / msPerDay));
  }

  checkAvailability() {
    const checkInStr = this.checkIn.toISOString().split('T')[0];
    const checkOutStr = this.checkOut.toISOString().split('T')[0];

    this.calculateNights();
    this.selectedRoom = null;
    this.finalPrice = 0;
    this.totalPrice = 0;
    this.isAvailable = false;
    this.rooms = [];
    this.extras.forEach(extra => extra.selected = false);

    this.isLoading = true;

    this.bookingService.getAvailableRooms(checkInStr, checkOutStr, this.adults, this.children).subscribe({
      next: (res: any) => {
        if (res.success) {
          this.rooms = res.data.rooms || [];
          this.extras = (res.data.extras || []).map((e: any) => ({ ...e, selected: false }));
          this.isAvailable = this.rooms.length > 0;
        } else {
          this.messageService.add({
            severity: 'warn',
            summary: 'No Rooms',
            detail: res.message || 'No available rooms found',
          });
          this.rooms = [];
          this.extras = [];
        }
        this.isLoading = false;
      },
    });
  }

  selectRoom(room: any) {
    this.selectedRoom = room;
    this.calculateNights();
    this.totalPrice = this.nights * room.pricePerNight;
    this.updateTotalPrice();
  }

  changeBooking() {
    this.isEditingBookingDetails = true;
  }

  saveBookingChanges() {
    this.checkIn = new Date(this.tempCheckIn);
    this.checkOut = new Date(this.tempCheckOut);
    this.adults = this.tempAdults;
    this.children = this.tempChildren;

    this.isEditingBookingDetails = false;
    this.calculateNights();
    if (this.selectedRoom) {
      this.totalPrice = this.nights * this.selectedRoom.pricePerNight;
      this.updateTotalPrice();
    }
    this.checkAvailability();
  }

  cancelBookingChanges() {
    this.tempCheckIn = new Date(this.checkIn);
    this.tempCheckOut = new Date(this.checkOut);
    this.tempAdults = this.adults;
    this.tempChildren = this.children;
    this.isEditingBookingDetails = false;
  }

  togglePriceBreakdown(event: Event) {
    event.preventDefault();
    this.showPriceBreakdown = !this.showPriceBreakdown;
  }

  updateTotalPrice() {
    if (!this.selectedRoom) {
      this.finalPrice = 0;
      return;
    }
    let extrasTotal = 0;
    this.extras.forEach(extra => {
      if (extra.selected) {
        extrasTotal += extra.price;
      }
    });
    this.finalPrice = this.totalPrice + extrasTotal;
  }

  hasSelectedExtras(): boolean {
    return this.extras.some(extra => extra.selected);
  }

  getSelectedExtras() {
    return this.extras.filter(extra => extra.selected);
  }

  isDateRangeValid(): boolean {
    return this.tempCheckIn < this.tempCheckOut &&
      this.tempAdults > 0 &&
      this.tempAdults + this.tempChildren <= 10;
  }

  generateReservationSummary(): string {
    const extrasSelected = this.getSelectedExtras()
      .map(extra => `- ${extra.name} (₹${extra.price.toFixed(2)})`)
      .join('\n');

    return `
  Guest Name: ${this.guest.firstName} ${this.guest.lastName}
  Email: ${this.guest.email}
  Phone: ${this.guest.phone || '-'}

  Address:
  ${this.guest.address1}
  ${this.guest.address2 || ''}
  ${this.guest.city}, ${this.guest.state}, ${this.guest.zip}
  ${this.guest.country}

  Message: ${this.guest.message || '-'}

  --- Reservation Details ---
  Check-in: ${this.checkIn.toDateString()}
  Check-out: ${this.checkOut.toDateString()}
  Nights: ${this.nights}
  Adults: ${this.adults}
  Children: ${this.children}

  Room: ${this.selectedRoom.name}
  Price per Night: ₹${this.selectedRoom.pricePerNight.toFixed(2)}
  Accommodation Total: ₹${this.totalPrice.toFixed(2)}

  Extras:
  ${extrasSelected || 'None'}

  Total Extras Price: ₹${(this.finalPrice - this.totalPrice).toFixed(2)}
  Deposit (20%): ₹${(this.finalPrice * 0.2).toFixed(2)}
  Total Price: ₹${this.finalPrice.toFixed(2)}
    `.trim();
  }

  next() {
    this.reservationSummaryText = this.generateReservationSummary();
    this.showGuestDetailsForm = true;
  }

  submitReservation(form: NgForm) {
    if (!form.valid) {
      this.messageService.add({
        severity: 'error',
        summary: 'Form Incomplete',
        detail: 'Please fill all required fields correctly',
      });

      Object.values(form.controls).forEach(control => {
        control.markAsTouched();
      });

      return;
    }
    this.isSubmit = true;

    this.reservationSummaryText = this.generateReservationSummary();

    const payload = {
      roomId: this.selectedRoom.id,
      checkIn: this.checkIn.toISOString().split('T')[0],
      checkOut: this.checkOut.toISOString().split('T')[0],
      adults: this.adults,
      children: this.children,
      extras: this.getSelectedExtras().map(extra => extra.id),
      totalPrice: this.finalPrice,
      firstName: this.guest.firstName,
      lastName: this.guest.lastName,
      email: this.guest.email,
      phone: this.guest.phone,
      addressLine1: this.guest.address1,
      addressLine2: this.guest.address2,
      city: this.guest.city,
      state: this.guest.state,
      zipCode: this.guest.zip,
      country: this.guest.country,
      message: this.guest.message,
      summaryText: this.reservationSummaryText
    };

    this.bookingService.submitBooking(payload).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'Booking Confirmed',
          detail: 'Your reservation was successfully submitted!',
        });
        setTimeout(() => {
          this.router.navigate(['/landing']);
        }, 3000);
      },
      error: () => {
        this.messageService.add({
          severity: 'error',
          summary: 'Booking Failed',
          detail: 'Something went wrong while submitting your reservation',
        });
      }
    });
  }
}