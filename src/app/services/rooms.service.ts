import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class RoomsService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getRooms() {
    return this.http.get<any>(`${this.apiUrl}/rooms/list`);
  }

  createRoomWithImage(formData: FormData) {
    return this.http.post<any>(`${this.apiUrl}/rooms/create`, formData);
  }

  updateRoomWithImage(id: number, formData: FormData) {
    return this.http.put<any>(`${this.apiUrl}/rooms/update/${id}`, formData);
  }

  deleteRoom(id: number) {
    return this.http.delete(`${this.apiUrl}/rooms/delete/${id}`);
  }
  
}
