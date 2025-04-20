import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CalendarModule } from 'primeng/calendar';
import { DropdownModule } from 'primeng/dropdown';
import { ButtonModule } from 'primeng/button';
import { RippleModule } from 'primeng/ripple';

@Component({
  selector: 'hero-widget',
  standalone: true,
  imports: [CalendarModule, DropdownModule, ButtonModule, RippleModule, FormsModule],
  templateUrl: './hero-widget.component.html',
  styleUrls: ['./hero-widget.component.css']
})
export class HeroWidget {

menuOpen: boolean = false;
  checkIn: Date | undefined;
  checkOut: Date | undefined;
  adults: number | undefined;
  children: number | undefined;

  adultsOptions = Array.from({ length: 5 }, (_, i) => ({ label: `${i + 1}`, value: i + 1 }));
  childrenOptions = Array.from({ length: 5 }, (_, i) => ({ label: `${i}`, value: i }));

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }
}
