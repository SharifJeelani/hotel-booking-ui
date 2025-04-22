// hero-widget.component.ts
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CalendarModule } from 'primeng/calendar';
import { DropdownModule } from 'primeng/dropdown';
import { ButtonModule } from 'primeng/button';
import { RippleModule } from 'primeng/ripple';
import { CommonModule } from '@angular/common';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { Router } from '@angular/router';


@Component({
  selector: 'hero-widget',
  standalone: true,
  imports: [CalendarModule,CommonModule, DropdownModule, ButtonModule, RippleModule, FormsModule,ToastModule],
  providers: [MessageService],
  templateUrl: './hero-widget.component.html',
  styleUrls: ['./hero-widget.component.css']
})
export class HeroWidget {

  today: Date = new Date();
  logoPath = 'assets/images/logo.png';
  isMobileMenuOpen = false;
  checkIn: Date | null = null;
  checkOut: Date | null = null;
  adults: number = 1;
  children: number = 0;
  adultsOptions: { label: string; value: number }[] = [];
  childrenOptions: { label: string; value: number }[] = [];
  
  
  constructor(
    private router: Router,
    private messageService: MessageService
  ) {}
  
  ngOnInit() {
    this.initializeDropdownOptions();
    window.addEventListener('resize', this.handleResize.bind(this));
    this.handleResize();
  }
  
  initializeDropdownOptions() {
    this.adultsOptions = Array.from({ length: 10 }, (_, i) => ({
      label: `${i + 1}`, value: i + 1
    }));

    this.childrenOptions = Array.from({ length: 11 }, (_, i) => ({
      label: `${i}`, value: i
    }));
  }

  onCheckInSelected() {
    if (this.checkOut && this.checkIn && this.checkOut < this.checkIn) {
      this.checkOut = null;
    }
  }

  onSearch() {
    if (!this.checkIn || !this.checkOut) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Missing Fields',
        detail: 'Please select both check-in and check-out dates.',
      });
      return;
    }
  
    if (this.checkOut < this.checkIn) {
      this.messageService.add({
        severity: 'error',
        summary: 'Invalid Dates',
        detail: 'Check-out date cannot be before check-in date.',
      });
      return;
    }
    const queryParams = {
      checkIn: this.checkIn.toISOString(),
      checkOut: this.checkOut.toISOString(),
      adults: this.adults,
      children: this.children
    };
    console.log(queryParams,"queryParams")
    this.router.navigate(['/booking-results'], { queryParams });
  }
  
  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }
  
  toggleSubmenu(event: Event) {
    if (window.innerWidth <= 768) {
      event.preventDefault();
      const target = event.target as HTMLElement;
      const parent = target.parentElement;
      if (parent) {
        parent.classList.toggle('active');
        const siblingItems = Array.from(parent.parentElement?.children || [])
          .filter(item => item !== parent && item.classList.contains('active'));
        siblingItems.forEach(item => item.classList.remove('active'));
      }
    }
  }

  
  handleResize() {
    if (window.innerWidth > 1035 && this.isMobileMenuOpen) {
      this.isMobileMenuOpen = false;
      const activeSubmenus = document.querySelectorAll('.header-nav > ul > li.active');
      activeSubmenus.forEach(item => item.classList.remove('active'));
    }
  }
  
  ngOnDestroy() {
    window.removeEventListener('resize', this.handleResize.bind(this));
  }

}