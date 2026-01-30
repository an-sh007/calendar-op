using Microsoft.AspNetCore.Mvc;
using Backend.Services;
using System;
using System.Globalization;
using Backend.Models;

namespace Backend.Controllers
{
    [ApiController]
    [Route("api/calendaritem")]
    public sealed class CalendarItemController : ControllerBase
    {
        private readonly CalendarItemService _service;

        public CalendarItemController(CalendarItemService service)
        {
            _service = service;
        }

        [HttpPost]
        [Route("AddBooking")]
        public IActionResult AddBooking([FromBody] CalendarItem request)
        {
            _service.AddBooking(request.GuestName, request.StartDate, request.EndDate, request.Status);
            return Ok();
        }

        [HttpDelete]
        [Route("DeleteBooking")]
        public IActionResult DeleteBooking([FromQuery] int Index)
        {
            _service.DeleteBooking(Index);
            return Ok();
        }

        [HttpGet]
        [Route("GetItems")]
        public IActionResult GetItems()
        {
            var result = _service.GetItems();
            foreach (var item in result)
            {
                Console.WriteLine($"Item: {item.GuestName}, {item.StartDate}, {item.Status}");
            }
            return Ok(result);
        }
    }
}
