import { Component } from '@angular/core';
import { BtnAddClickService } from '../btnaddclick/btnaddclick.service';

@Component({
  selector: 'app-btnaddbooking',
  templateUrl: './btnaddbooking.component.html'
})
export class BtnAddBookingComponent {
  booking = {
    guestName: '',
    startDate: '',
    endDate: '',
    status: 'Confirmed'
  };
  result: any;
  loading = false;
  error: string | null = null;

  constructor(private service: BtnAddClickService) {}

  addBooking() {
    this.loading = true;
    this.error = null;

    // Convert datetime-local strings to ISO format for backend
    const bookingData = {
      guestName: this.booking.guestName,
      startDate: this.booking.startDate,
      endDate: this.booking.endDate,
      status: this.booking.status
    };

    this.service.addBooking(bookingData).subscribe({
      next: (res) => {
        this.result = res;
        this.loading = false;
        console.log('Booking added:', res);
        // Notify that booking was added
        this.service.notifyBookingAdded();
        // Reset form
        this.booking = {
          guestName: '',
          startDate: '',
          endDate: '',
          status: 'Confirmed'
        };
      },
      error: (err) => {
        this.error = 'Failed to add booking';
        this.loading = false;
        console.error(err);
      }
    });
  }
}
