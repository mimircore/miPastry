using Microsoft.AspNetCore.Mvc;
using miPastry.BusinessLogic.DTOs;
using miPastry.BusinessLogic.Interfaces;

namespace MiPastry.Api.Controller;

[Route("api/[controller]")]
[ApiController]
public class OrderController : ControllerBase
{
    private readonly IOrderService _orderService;

    public OrderController(IOrderService orderService)
    {
        _orderService = orderService;
    }

    [HttpGet("all")]
    public async Task<IActionResult> GetAllOrders()
    {
        var orders = await _orderService.GetAllOrdersAsync();
        return Ok(orders);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetOrderById(string id)
    {
        var order = await _orderService.GetOrderByIdAsync(id);
        if (order is null)
            return NotFound(new { Message = $"Order with ID {id} not found" });

        return Ok(order);
    }

    [HttpGet("user/{email}")]
    public async Task<IActionResult> GetOrdersByUser(string email)
    {
        var orders = await _orderService.GetOrdersByUserEmailAsync(email);
        return Ok(orders);
    }

    [HttpPost]
    public async Task<IActionResult> CreateOrder([FromBody] OrderDto orderDto)
    {
        var created = await _orderService.CreateOrderAsync(orderDto);
        return Created($"/api/order/{created.Id}", created);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteOrder(string id)
    {
        var deleted = await _orderService.DeleteOrderAsync(id);
        if (!deleted)
            return NotFound(new { Message = $"Order with ID {id} not found" });

        return NoContent();
    }
}
