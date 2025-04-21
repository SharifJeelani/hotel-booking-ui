// hero-widget.component.ts
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CalendarModule } from 'primeng/calendar';
import { DropdownModule } from 'primeng/dropdown';
import { ButtonModule } from 'primeng/button';
import { RippleModule } from 'primeng/ripple';
import { CommonModule } from '@angular/common';
import { SelectItem } from 'primeng/select';

@Component({
  selector: 'hero-widget',
  standalone: true,
  imports: [CalendarModule,CommonModule, DropdownModule, ButtonModule, RippleModule, FormsModule],
  templateUrl: './hero-widget.component.html',
  styleUrls: ['./hero-widget.component.css']
})
export class HeroWidget {

  logoPath = 'assets/images/logo.png';

  // Mobile menu state
  isMobileMenuOpen = false;
  
  // Booking form properties
  checkIn: Date | null = null;
  checkOut: Date | null = null;
  adults: number = 2;
  children: number = 0;
  
  // Dropdown options
  adultsOptions: SelectItem[] = [];
  childrenOptions: SelectItem[] = [];
  
  constructor() { }
  
  ngOnInit() {
    // Initialize dropdown options
    this.initializeDropdownOptions();
    
    // Add event listener for window resize
    window.addEventListener('resize', this.handleResize.bind(this));
    
    // Initial check for mobile/desktop view
    this.handleResize();
  }
  
  /**
   * Initialize dropdown options for booking form
   */
  initializeDropdownOptions() {
    // Adults options (1-10)
    for (let i = 1; i <= 10; i++) {
      // this.adultsOptions.push({ label: i.toString(), value: i });
    }
    
    // Children options (0-10)
    for (let i = 0; i <= 10; i++) {
      // this.childrenOptions.push({ label: i.toString(), value: i });
    }
  }
  
  /**
   * Toggle mobile menu visibility
   */
  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }
  
  /**
   * Toggle submenu visibility on mobile devices
   * @param event Click event
   */
  toggleSubmenu(event: Event) {
    if (window.innerWidth <= 768) {
      event.preventDefault();
      const target = event.target as HTMLElement;
      const parent = target.parentElement;
      
      if (parent) {
        // Toggle active class
        parent.classList.toggle('active');
        
        // Find all other active submenus and close them
        const siblingItems = Array.from(parent.parentElement?.children || [])
          .filter(item => item !== parent && item.classList.contains('active'));
        
        siblingItems.forEach(item => item.classList.remove('active'));
      }
    }
  }
  
  /**
   * Handle window resize events
   */
  handleResize() {
    // Close mobile menu if window is resized to desktop view
    if (window.innerWidth > 768 && this.isMobileMenuOpen) {
      this.isMobileMenuOpen = false;
      
      // Remove active classes from submenus
      const activeSubmenus = document.querySelectorAll('.header-nav > ul > li.active');
      activeSubmenus.forEach(item => item.classList.remove('active'));
    }
  }
  
  /**
   * Clean up event listeners when component is destroyed
   */
  ngOnDestroy() {
    window.removeEventListener('resize', this.handleResize.bind(this));
  }
}