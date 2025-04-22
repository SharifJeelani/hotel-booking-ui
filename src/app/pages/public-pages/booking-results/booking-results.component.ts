import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FooterWidget } from '../../landing/components/footerwidget';
import { TopbarWidget } from '../../landing/components/topbarwidget.component';
import { CardModule } from 'primeng/card';

@Component({
  standalone: true,
  imports: [CommonModule,FooterWidget,TopbarWidget,CardModule ],
  selector: 'app-booking-results',
  templateUrl: './booking-results.component.html',
  styleUrls: ['./booking-results.component.scss']
})
export class BookingResultsComponent implements OnInit {
  checkIn: string = '';
  checkOut: string = '';
  adults: number = 0;
  children: number = 0;

  nights: number = 0;
  totalPrice: number = 0;
  isAvailable: boolean = false;
  isLoading: boolean = true;
  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.checkIn = params['checkIn'];
      this.checkOut = params['checkOut'];
      this.adults = +params['adults'];
      this.children = +params['children'];

      this.checkAvailability();
    });
  }

  checkAvailability() {
    const checkInDate = new Date(this.checkIn);
    const checkOutDate = new Date(this.checkOut);
    const msPerDay = 1000 * 60 * 60 * 24;
    this.nights = Math.floor((checkOutDate.getTime() - checkInDate.getTime()) / msPerDay);

    // Simulate backend call (replace with real HTTP)
    setTimeout(() => {
      // ✅ Available if check-in is 2+ days in future
      this.isAvailable = checkInDate > new Date(Date.now() + msPerDay);
      this.totalPrice = this.nights * 250;
      this.isLoading = false;
    }, 1200);
  }

  changeBooking() {
    this.router.navigate(['/landing']);
  }

  goToConfirmation() {
    this.router.navigate(['/booking-confirmation']); // you can set this page
  }
}
