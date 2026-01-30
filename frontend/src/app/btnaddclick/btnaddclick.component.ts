import { Component, OnInit } from '@angular/core';
import { BtnAddClickService } from './btnaddclick.service';
import { CalendarItem } from '../models/calendaritem.model';

@Component({
  selector: 'app-btnaddclick',
  templateUrl: './btnaddclick.component.html'
})
export class BtnAddClickComponent implements OnInit {

  items: CalendarItem[] = [];

  constructor(private service: BtnAddClickService) {}

  ngOnInit(): void {
    // Load data when component loads
    this.refresh();

    // Subscribe to booking added events
    this.service.bookingAdded$.subscribe(() => {
      this.refresh();
    });
  }

  refresh(): void {
    this.service.getItems().subscribe({
      next: (data) => {
        console.log('Calendar items loaded', data);
        this.items = data;
      },
      error: (err) => {
        console.error('Error loading calendar items', err);
      }
    });
  }

  deleteBooking(index: number): void {
    if (confirm('Are you sure you want to delete this booking?')) {
      this.service.deleteBooking(index).subscribe({
        next: () => {
          console.log('Booking deleted');
          this.refresh(); // Reload the list
        },
        error: (err) => {
          console.error('Error deleting booking', err);
        }
      });
    }
  }
}
