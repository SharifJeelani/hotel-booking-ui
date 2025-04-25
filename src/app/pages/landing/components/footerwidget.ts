import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'footer-widget',
  imports: [RouterModule, CommonModule],
  template: `
    <footer class="font-sans" style="background-color: #1f2a44; color: white;">

      <!-- SOCIAL + NEWSLETTER SECTION -->
      <div class="w-full p-4 md:p-5 lg:px-8 lg:py-6 flex flex-column md:flex-row justify-content-between gap-5 text-left">
        
        <!-- Social Media -->
        <div class="flex-1">
          <h4 class="text-sm font-semibold mb-1 text-white text-uppercase">Social Media</h4>
          <p class="text-sm mb-3" style="color: #cbd5e1;">Follow THE ARKAY</p>

          <div class="flex gap-3">
            <a href="#" class="flex align-items-center justify-content-center border-circle" 
               style="width: 2.5rem; height: 2.5rem; background-color: #3e4a61;"
               [ngStyle]="{ transition: '0.3s' }"
               (mouseenter)="hover($event, '#d26a4a')" 
               (mouseleave)="hover($event, '#3e4a61')">
              <i class="fab fa-facebook-f text-white"></i>
            </a>
            <a href="#" class="flex align-items-center justify-content-center border-circle" 
               style="width: 2.5rem; height: 2.5rem; background-color: #3e4a61;"
               [ngStyle]="{ transition: '0.3s' }"
               (mouseenter)="hover($event, '#d26a4a')" 
               (mouseleave)="hover($event, '#3e4a61')">
              <i class="fab fa-twitter text-white"></i>
            </a>
            <a href="#" class="flex align-items-center justify-content-center border-circle" 
               style="width: 2.5rem; height: 2.5rem; background-color: #3e4a61;"
               [ngStyle]="{ transition: '0.3s' }"
               (mouseenter)="hover($event, '#d26a4a')" 
               (mouseleave)="hover($event, '#3e4a61')">
              <i class="fab fa-google-plus-g text-white"></i>
            </a>
            <a href="#" class="flex align-items-center justify-content-center border-circle" 
               style="width: 2.5rem; height: 2.5rem; background-color: #3e4a61;"
               [ngStyle]="{ transition: '0.3s' }"
               (mouseenter)="hover($event, '#d26a4a')" 
               (mouseleave)="hover($event, '#3e4a61')">
              <i class="fab fa-instagram text-white"></i>
            </a>
          </div>
        </div>

        <!-- Newsletter -->
        <div class="flex-1">
          <h4 class="text-sm font-semibold mb-1 text-white text-uppercase">Newsletter</h4>
          <p class="text-sm mb-3" style="color: #cbd5e1;">We love to share new offers and exclusive promotions</p>

          <form class="flex flex-row flex-wrap gap-2 align-items-center max-w-30rem">
            <input type="email" placeholder="Enter your e-mail address"
                   class="flex-grow-1 p-2 border-none text-white"
                   style="background-color: #3e4a61; color: white; font-size: 0.9rem; outline: none;"
                   />
            <button type="submit"
                    class="px-3 py-2 text-white border-none font-semibold text-uppercase cursor-pointer"
                    style="background-color: #d26a4a; font-size: 0.9rem;">
              Send
            </button>
          </form>
        </div>
      </div>

      <!-- MAIN FOOTER SECTION -->
      <div class="text-center pt-5 pb-5 px-4" style="border-top: 1px solid #32405c;">
        <h2 class="text-2xl md:text-3xl font-semibold mb-2">THE ARKAY</h2>
        <p class="text-sm mt-1 mb-2 tracking-wider">HOTEL - RESTAURANT</p>
        
        <div class="mb-2 text-lg" style="color: #d26a4a;">
          <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
        </div>

        <p class="text-sm mb-4" style="color: #cbd5e1;">THE ARKAY HOTEL</p>

        <div class="flex flex-column md:flex-row justify-content-center align-items-center gap-4 text-sm mb-5" style="color: #cbd5e1;">
          <div class="flex align-items-center gap-1">
            <span>Sonamarg, Gund,Ganderbal, Jammu and Kashmir</span>
          </div>
          <div class="flex align-items-center gap-1">
            <span class="material-icons text-sm">Call</span>
            <span>+91 9622773640</span>
          </div>
          <div class="flex align-items-center gap-1">
            <span class="material-icons text-sm">Send</span>
            <span>infothearkay.com</span>
          </div>
        </div>

        <nav class="flex flex-wrap justify-content-center align-items-center gap-3 text-sm font-semibold text-uppercase mb-4">
          <a routerLink="/home" class="hover:text-orange-500">Home</a>
          <a routerLink="/rooms" class="hover:text-orange-500">Rooms</a>
          <a routerLink="/about" class="hover:text-orange-500">About Us</a>
          <a routerLink="/blog" class="hover:text-orange-500">Blog</a>
          <a routerLink="/gallery" class="hover:text-orange-500">Gallery</a>
          <a routerLink="/contact" class="hover:text-orange-500">Contact</a>
        </nav>

        <div class="text-xs" style="color: #94a3b8;">
          Developed by <span class="font-semibold text-white">Sharif Jeelani</span>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    @import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css');
    .material-icons {
      font-size: 1rem;
      vertical-align: middle;
    }
  `]
})
export class FooterWidget {
  hover(event: any, color: string) {
    event.currentTarget.style.backgroundColor = color;
  }
}
