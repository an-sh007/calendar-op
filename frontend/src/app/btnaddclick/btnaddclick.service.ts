import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, Subject } from 'rxjs';
import { CalendarItem } from '../models/calendaritem.model';

@Injectable({
  providedIn: 'root'
})
export class BtnAddClickService {

  private apiUrl = 'http://localhost:5000/api/calendaritem/GetItems';
  private addBookingUrl = 'http://localhost:5000/api/calendaritem/AddBooking';
  private deleteBookingUrl = 'http://localhost:5000/api/calendaritem/DeleteBooking';

  // Subject to notify when a booking is added
  private bookingAddedSource = new Subject<void>();
  bookingAdded$ = this.bookingAddedSource.asObservable();

  constructor(private http: HttpClient) {}

  // Get all calendar items from backend
  getItems(): Observable<CalendarItem[]> {
    return this.http.get<CalendarItem[]>(this.apiUrl);
  }

  // Add a new booking
  addBooking(booking: any): Observable<any> {
    return this.http.post<any>(this.addBookingUrl, booking);
  }

  // Delete a booking by index
  deleteBooking(index: number): Observable<any> {
    return this.http.delete<any>(`${this.deleteBookingUrl}?Index=${index}`);
  }

  // Notify that a booking was added
  notifyBookingAdded(): void {
    this.bookingAddedSource.next();
  }
}
