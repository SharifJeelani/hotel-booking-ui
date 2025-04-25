import { Component } from '@angular/core';
import { StyleClassModule } from 'primeng/styleclass';
import { Router, RouterModule } from '@angular/router';
import { RippleModule } from 'primeng/ripple';
import { ButtonModule } from 'primeng/button';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'topbar-widget',
    standalone: true,
    imports: [RouterModule,CommonModule, StyleClassModule, ButtonModule, RippleModule],
    styleUrls: ['./hero-widget.component.css'],
    template: `<!-- Header -->
    <div class="site-header header-over" style="background-color: #24324a;position: static;">
      <!-- Top Bar -->
      <div class="header-top">
        <div class="wrapper">
          <div class="header-contact">
            <ul>
              <li class="phones">+1 800 123 4567</li>
              <li><a href="#"><i class="pi pi-facebook"></i></a></li>
              <li><a href="#"><i class="pi pi-twitter"></i></a></li>
              <li><a href="#"><i class="pi pi-instagram"></i></a></li>
            </ul>
          </div>
        </div>
      </div>
    
      <!-- Bottom Header -->
      <div class="header-bottom">
        <div class="wrapper">
          
          <!-- Mobile Logo Block -->
          <div class="mobile-logo-block">
            <h1 class="brand-title">The ARKAY</h1>
            <p class="brand-subtitle">HOTEL • RESTAURANT</p>
            <p class="brand-stars">★★★</p>
          </div>
          
          <!-- Center Logo (desktop only) -->
          <div class="header-logo">
            <h1 class="brand-title">THE ARKAY</h1>
            <p class="brand-subtitle">HOTEL • RESTAURANT</p>
          </div>
          
          <!-- Toggle Button for Mobile -->
          <div class="header-toggle" (click)="toggleMobileMenu()">
            <i class="fa fa-bars"></i>
          </div>
          
          <!-- Navigation Menu -->
             <div class="header-nav" [ngClass]="{'active': isMobileMenuOpen}">
               <ul class="nav-left">
                 <li><a href="#">Home</a></li>
                 <li><a href="#">About Us</a></li>
                 <li class="sub">
                   <a href="#" (click)="toggleSubmenu($event)">Rooms</a>
                   <ul class="sub">
                     <li><a href="#">Room Listing</a></li>
                     <li><a href="#">Room Details</a></li>
                   </ul>
                 </li>
                 <li><a href="#">Services</a></li>
               </ul>
               <ul class="nav-right">
                 <li><a href="#">Gallery</a></li>
                 <li class="sub">
                   <a href="#" (click)="toggleSubmenu($event)">Booking</a>
                   <ul class="sub">
                     <li><a href="#">Booking Appointment</a></li>
                     <li><a href="#">Contact Form</a></li>
                     <li><a href="#">Hotel Booking</a></li>
                   </ul>
                 </li>
                 <!-- <li class="sub">
                   <a href="#" (click)="toggleSubmenu($event)">Blog</a>
                   <ul class="sub">
                     <li><a href="#">Listing</a></li>
                     <li><a href="#">Vimeo</a></li>
                     <li><a href="#">YouTube</a></li>
                     <li><a href="#">Photo</a></li>
                     <li><a href="#">Gallery</a></li>
                   </ul>
                 </li> -->
                 <li><a href="#">Contact</a></li>
                 <li><a routerLink="/auth/login">Login</a></li>
               </ul>
             </div>
        </div>
      </div>
    </div>
    <br>
    `
})
export class TopbarWidget {

    isMobileMenuOpen = false;
    constructor(public router: Router) {}

    ngOnInit() {
      window.addEventListener('resize', this.handleResize.bind(this));
      this.handleResize();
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
