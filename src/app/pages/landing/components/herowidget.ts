// hero-widget.component.ts
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CalendarModule } from 'primeng/calendar';
import { DropdownModule } from 'primeng/dropdown';
import { ButtonModule } from 'primeng/button';
import { RippleModule } from 'primeng/ripple';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'hero-widget',
  standalone: true,
  imports: [CalendarModule,CommonModule, DropdownModule, ButtonModule, RippleModule, FormsModule],
  templateUrl: './hero-widget.component.html',
  styleUrls: ['./hero-widget.component.css']
})
export class HeroWidget {

  logoPath = 'assets/images/logo.png';

  isMobileMenuOpen = false;

  // Booking form fields
  checkIn: Date | undefined;
  checkOut: Date | undefined;
  adults: number | undefined;
  children: number | undefined;

  // Dropdown options
  adultsOptions = Array.from({ length: 5 }, (_, i) => ({ label: `${i + 1}`, value: i + 1 }));
  childrenOptions = Array.from({ length: 5 }, (_, i) => ({ label: `${i}`, value: i }));

  // Optionally handle search logic
  search() {
    console.log('Searching with:', {
      checkIn: this.checkIn,
      checkOut: this.checkOut,
      adults: this.adults,
      children: this.children
    });
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }
}
