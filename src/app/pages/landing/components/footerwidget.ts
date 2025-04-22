import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'footer-widget',
  standalone: true,
  imports: [RouterModule],
  template: `
    <footer class="bg-[#1f2a44] text-white text-center font-sans">

      <!-- SOCIAL + NEWSLETTER SECTION -->
      <div class="w-full px-4 md:px-12 lg:px-32 py-10 flex flex-col md:flex-row justify-between gap-10 text-left">
        <!-- Social Media -->
        <div class="flex-1">
          <h4 class="uppercase text-sm tracking-wider mb-1 text-white font-semibold">Social Media</h4>
          <p class="text-xs tracking-wide mb-4 text-[#cbd5e1]">Follow THE ARKAY </p>
          <div class="flex gap-4">
            <a href="#" class="bg-[#3e4a61] w-10 h-10 rounded-full flex items-center justify-center hover:bg-[#d26a4a] transition">
              <i class="fab fa-facebook-f text-white"></i>
            </a>
            <a href="#" class="bg-[#3e4a61] w-10 h-10 rounded-full flex items-center justify-center hover:bg-[#d26a4a] transition">
              <i class="fab fa-twitter text-white"></i>
            </a>
            <a href="#" class="bg-[#3e4a61] w-10 h-10 rounded-full flex items-center justify-center hover:bg-[#d26a4a] transition">
              <i class="fab fa-google-plus-g text-white"></i>
            </a>
            <a href="#" class="bg-[#3e4a61] w-10 h-10 rounded-full flex items-center justify-center hover:bg-[#d26a4a] transition">
              <i class="fab fa-instagram text-white"></i>
            </a>
          </div>
        </div>

        <!-- Newsletter -->
        <div class="flex-1">
          <h4 class="uppercase text-sm tracking-wider mb-1 text-white font-semibold">Newsletter</h4>
          <p class="text-xs tracking-wide mb-4 text-[#cbd5e1]">We love to share new offers and exclusive promotions</p>
          <form class="flex max-w-md">
            <input type="email" placeholder="Enter your e-mail address"
                   class="flex-grow px-4 py-2 bg-[#3e4a61] text-white text-sm placeholder-[#cbd5e1] border-none focus:outline-none" />
            <button type="submit"
                    class="bg-[#d26a4a] text-white px-6 py-2 text-sm font-semibold uppercase hover:bg-[#e67e5c] transition">
              Send
            </button>
          </form>
        </div>
      </div>

      <!-- MAIN FOOTER SECTION -->
      <div class="text-center py-10 px-4 border-t border-[#32405c]">
        <h2 class="text-3xl md:text-4xl font-semibold mb-1">THE ARKAY </h2>
        <p class="text-sm tracking-widest mt-1 mb-2">HOTEL - RESTAURANT</p>
        <div class="text-[#d26a4a] text-lg space-x-1 mb-2">
          <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
        </div>

        <p class="text-sm text-[#cbd5e1] mb-4">THE ARKAY HOTEL 
          <!---  <a href="https://ninetheme.com" class="text-[#a5b4fc] hover:underline">ninetheme.com</a> -->
        </p>

        <div class="flex flex-col md:flex-row justify-center items-center gap-6 text-[#cbd5e1] text-sm mb-6">
          <div class="flex items-center gap-1">
            <span>Sonamarg, Gund,Ganderbal, Jammu and Kashmir</span>
          </div>
          <div class="flex items-center gap-1">
            <span class="material-icons text-base">Call</span>
            <span>+919622773640</span>
          </div>
          <div class="flex items-center gap-1">
            <span class="material-icons text-base">Send</span>
            <span>infothearkay.com</span>
          </div>
        </div>

        <nav class="space-x-6 text-white font-semibold tracking-wide uppercase text-sm mb-4">
          <a routerLink="/home" class="hover:text-[#d26a4a]">Home</a>
          <a routerLink="/rooms" class="hover:text-[#d26a4a]">Rooms</a>
          <a routerLink="/about" class="hover:text-[#d26a4a]">About Us</a>
          <a routerLink="/blog" class="hover:text-[#d26a4a]">Blog</a>
          <a routerLink="/gallery" class="hover:text-[#d26a4a]">Gallery</a>
          <a routerLink="/contact" class="hover:text-[#d26a4a]">Contact</a>
        </nav>

        <div class="text-xs text-[#94a3b8]">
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
export class FooterWidget {}
