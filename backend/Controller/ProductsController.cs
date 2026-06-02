using Microsoft.AspNetCore.Mvc;
using miPastry.Model.Product;
using miPastry.BusinessLogic.Interfaces;
using MiPastry.Api.Filters;

namespace MiPastry.Api.Controller;

[ApiController]
[Route("api/[controller]")]
public class ProductsController : ControllerBase
{
    private readonly IProductService _service;
    public ProductsController(IProductService service) => _service = service;

    [HttpGet]
    public async Task<IActionResult> GetAll(CancellationToken ct) =>
        Ok(await _service.GetAllAsync(ct));

    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetById(int id, CancellationToken ct)
    {
        var dto = await _service.GetByIdAsync(id, ct);
        return dto is null ? NotFound(new { Message = $"Product {id} not found" }) : Ok(dto);
    }

    [HttpPost]
    [AdminMod]
    public async Task<IActionResult> Create([FromBody] CreateProductDto dto, CancellationToken ct)
    {
        if (!ModelState.IsValid) return ValidationProblem(ModelState);
        var created = await _service.CreateAsync(dto, ct);
        return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
    }

    [HttpPut("{id:int}")]
    [AdminMod]
    public async Task<IActionResult> Update(int id, [FromBody] UpdateProductDto dto, CancellationToken ct)
    {
        if (!ModelState.IsValid) return ValidationProblem(ModelState);
        var updated = await _service.UpdateAsync(id, dto, ct);
        return updated is null ? NotFound(new { Message = $"Product {id} not found" }) : Ok(updated);
    }

    [HttpDelete("{id:int}")]
    [AdminMod]
    public async Task<IActionResult> Delete(int id, CancellationToken ct)
    {
        var ok = await _service.DeleteAsync(id, ct);
        return ok ? NoContent() : NotFound(new { Message = $"Product {id} not found" });
    }

    [HttpPost("{id:int}/like")]
    public async Task<IActionResult> ToggleLike(int id, [FromQuery] bool increment, CancellationToken ct)
    {
        var updated = await _service.ToggleLikeAsync(id, increment, ct);
        return updated is null ? NotFound(new { Message = $"Product {id} not found" }) : Ok(updated);
    }
}
