import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class BookingResultsService {
  private url = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getAvailableRooms(checkIn: string, checkOut: string, adults: number, children: number) {
    const params = new HttpParams()
      .set('checkIn', checkIn)
      .set('checkOut', checkOut)
      .set('adults', adults)
      .set('children', children);

    return this.http.get<any>(`${this.url}/rooms/available`, { params });
  }

  getExtras() {
    return this.http.get<any[]>(`${this.url}/extras/getAll`);
  }

  submitBooking(payload: any) {
    return this.http.post(`${this.url}/bookings/submit`, payload);
  }
}
