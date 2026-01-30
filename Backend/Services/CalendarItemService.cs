using Backend.Models;
using System;
using System.Collections.Generic;

namespace Backend.Services
{
    public sealed class CalendarItemService
    {
        private static List<CalendarItem> Items = new List<CalendarItem>
        {
            new CalendarItem
            {
                GuestName = "Sample Guest",
                StartDate = DateTime.Today,
                EndDate = DateTime.Today.AddDays(1),
                Status = "Confirmed"
            }
        };

        public List<CalendarItem> GetItems()
        {
            return Items;
        }

        public void AddBooking(string Guest, DateTime AStart, DateTime AEnd, string AStatus)
        {
            Items.Add(new CalendarItem
            {
                GuestName = Guest,
                StartDate = AStart,
                EndDate = AEnd,
                Status = AStatus
            });
        }

        public void DeleteBooking(int Index)
        {
            if (Index >= 0 && Index < Items.Count)
                Items.RemoveAt(Index);
        }
    }
}
