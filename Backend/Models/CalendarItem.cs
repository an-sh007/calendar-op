
using System;
namespace Backend.Models
{
	public class CalendarItem
	{
		public string GuestName { get; set; }
		public DateTime StartDate { get; set; }
		public DateTime EndDate { get; set; }
		public string Status { get; set; }
	}
}
