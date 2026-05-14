using Microsoft.AspNetCore.Mvc;
using miPastry.BusinessLogic.DTOs;
using miPastry.BusinessLogic.Interfaces;

namespace MiPastry.Api.Controller;

[Route("api/[controller]")]
[ApiController]
public class ProductsController : ControllerBase
{
    private readonly IProductService _productService;

    public ProductsController(IProductService productService)
    {
        _productService = productService;
    }

    [HttpGet]
    public async Task<IActionResult> GetAllProducts()
    {
        var products = await _productService.GetAllProductsAsync();
        return Ok(products);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetProductById(string id)
    {
        var product = await _productService.GetProductByIdAsync(id);
        if (product is null)
            return NotFound(new { Message = $"Product with ID {id} not found" });

        return Ok(product);
    }

    [HttpPost]
    public async Task<IActionResult> CreateProduct([FromBody] ProductDto productDto)
    {
        var created = await _productService.CreateProductAsync(productDto);
        return Created($"/api/products/{created.Id}", created);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateProduct(string id, [FromBody] ProductDto productDto)
    {
        var updated = await _productService.UpdateProductAsync(id, productDto);
        if (updated is null)
            return NotFound(new { Message = $"Product with ID {id} not found" });

        return Ok(updated);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteProduct(string id)
    {
        var deleted = await _productService.DeleteProductAsync(id);
        if (!deleted)
            return NotFound(new { Message = $"Product with ID {id} not found" });

        return NoContent();
    }
}
