import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FooterWidget } from '../../landing/components/footerwidget';
import { TopbarWidget } from '../../landing/components/topbarwidget.component';
import { CardModule } from 'primeng/card';
import { CheckboxModule } from 'primeng/checkbox';
import { FormsModule, NgForm } from '@angular/forms';
import { RadioButtonModule } from 'primeng/radiobutton';
import { CalendarModule } from 'primeng/calendar'; // Add Calendar module
import { InputNumberModule } from 'primeng/inputnumber'; // Add InputNumber module
import { ButtonModule } from 'primeng/button'; // Add Button module
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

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
     FormsModule,ToastModule,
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

  // For editing
  isEditingBookingDetails: boolean = false;
  tempCheckIn: Date = new Date();
  tempCheckOut: Date = new Date();
  tempAdults: number = 1;
  tempChildren: number = 0;

  // Min date for calendar (today)
  minDate: Date = new Date();

  nights: number = 0;
  totalPrice: number = 0;
  isAvailable: boolean = false;
  isLoading: boolean = true;

  showPriceBreakdown: boolean = false;
  finalPrice: number = 0;

  selectedRoom: any = null;
  reservationSummaryText: string = '';


  // Available room types
  rooms: any[] = [
    {
      id: 1,
      name: 'Standard Room',
      description: 'Comfortable room with basic amenities',
      pricePerNight: 150,
      image: '../../../../assets/images/sonamarg.jpg',
      amenities: ['Queen bed', 'TV', 'WiFi', 'Air conditioning']
    },
    {
      id: 2,
      name: 'Deluxe Room',
      description: 'Spacious room with premium amenities',
      pricePerNight: 250,
      image: '../../../../assets/images/sonamarg.jpg',
      amenities: ['King bed', 'TV', 'WiFi', 'Air conditioning', 'Mini bar', 'Coffee maker']
    },
    {
      id: 3,
      name: 'Suite',
      description: 'Luxury suite with separate living area',
      pricePerNight: 350,
      image: '../../../../assets/images/sonamarg.jpg',
      amenities: ['King bed', 'Sofa bed', 'TV', 'WiFi', 'Air conditioning', 'Mini bar', 'Coffee maker', 'Bathtub']
    }
  ];

  extras: any[] = [
    {
      id: 1,
      name: 'Extra Bedding',
      price: 25,
      selected: false,
      description: 'Additional pillows and premium bedding'
    },
    {
      id: 2,
      name: 'Breakfast',
      price: 15,
      selected: false,
      description: 'Daily breakfast buffet'
    },
    {
      id: 3,
      name: 'Airport Transfer',
      price: 50,
      selected: false,
      description: 'Round-trip airport shuttle service'
    },
    {
      id: 4,
      name: 'Late Check-out',
      price: 30,
      selected: false,
      description: 'Extended check-out until 4:00 PM'
    }
  ];

  showGuestDetailsForm: boolean = false;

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



  constructor(private route: ActivatedRoute, private router: Router,private messageService :MessageService) { }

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

      this.checkAvailability();
    });
  }

  checkAvailability() {
    const checkInDate = new Date(this.checkIn);
    const checkOutDate = new Date(this.checkOut);
    const msPerDay = 1000 * 60 * 60 * 24;
    this.nights = Math.floor((checkOutDate.getTime() - checkInDate.getTime()) / msPerDay);

    this.selectedRoom = null;
    this.finalPrice = 0;

    this.extras.forEach(extra => extra.selected = false);

    // Simulate backend call (replace with real HTTP)
    this.isLoading = true;
    setTimeout(() => {
      // ✅ Available if check-in is 2+ days in future
      this.isAvailable = checkInDate > new Date(Date.now() + msPerDay);
      this.isLoading = false;
    }, 1200);
  }

  selectRoom(room: any) {
    this.selectedRoom = room;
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
    this.checkAvailability();
  }

  cancelBookingChanges() {
    this.tempCheckIn = new Date(this.checkIn);
    this.tempCheckOut = new Date(this.checkOut);
    this.tempAdults = this.adults;
    this.tempChildren = this.children;

    this.isEditingBookingDetails = false;
  }

  goToConfirmation() {
    const extras = {
      queryParams: {
        checkIn: this.checkIn.toISOString(),
        checkOut: this.checkOut.toISOString(),
        adults: this.adults,
        children: this.children,
        roomId: this.selectedRoom?.id,
        extras: this.getSelectedExtras().map(e => e.id).join(',')
      }
    };
    this.router.navigate(['/booking-confirmation'], extras);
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
      this.tempAdults + this.tempChildren <= 10; // Example max occupancy
  }
  generateReservationSummary(): string {
    const extrasSelected = this.getSelectedExtras()
      .map(extra => `- ${extra.name} ($${extra.price.toFixed(2)})`)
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
  Price per Night: $${this.selectedRoom.pricePerNight.toFixed(2)}
  Accommodation Total: $${this.totalPrice.toFixed(2)}
  
  Extras:
  ${extrasSelected || 'None'}
  
  Total Extras Price: $${(this.finalPrice - this.totalPrice).toFixed(2)}
  Deposit (20%): $${(this.finalPrice * 0.2).toFixed(2)}
  Total Price: $${this.finalPrice.toFixed(2)}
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

    this.reservationSummaryText = this.generateReservationSummary();

    // This is what you'd send to your backend
    const payload = {
      guest: this.guest,
      booking: {
        checkIn: this.checkIn,
        checkOut: this.checkOut,
        nights: this.nights,
        adults: this.adults,
        children: this.children
      },
      selectedRoom: this.selectedRoom,
      selectedExtras: this.getSelectedExtras(),
      totalPrice: this.finalPrice,
      reservationSummaryText: this.reservationSummaryText
    };

    console.log('Submitting reservation:', payload);

    // Here, you would make an HTTP call:
    // this.reservationService.submit(payload).subscribe(...);
  }

}