using AutoMapper;
using Microsoft.EntityFrameworkCore;
using miPastry.BusinessLogic.DTOs;
using miPastry.BusinessLogic.Interfaces;
using miPastry.Domain;
using miPastry.Infrastructure.Data;

namespace miPastry.BusinessLogic.Services;

public class ProductService : IProductService
{
    private readonly AppDbContext _db;
    private readonly IMapper _mapper;

    public ProductService(AppDbContext db, IMapper mapper)
    {
        _db = db;
        _mapper = mapper;
    }

    public async Task<IEnumerable<ProductDto>> GetAllProductsAsync()
    {
        var products = await _db.Products.ToListAsync();
        return _mapper.Map<IEnumerable<ProductDto>>(products);
    }

    public async Task<ProductDto?> GetProductByIdAsync(string id)
    {
        var product = await _db.Products.FindAsync(id);
        return product is null ? null : _mapper.Map<ProductDto>(product);
    }

    public async Task<ProductDto> CreateProductAsync(ProductDto productDto)
    {
        var product = _mapper.Map<Product>(productDto);
        product.Id = Guid.NewGuid().ToString();

        _db.Products.Add(product);
        await _db.SaveChangesAsync();

        return _mapper.Map<ProductDto>(product);
    }

    public async Task<ProductDto?> UpdateProductAsync(string id, ProductDto productDto)
    {
        var product = await _db.Products.FindAsync(id);
        if (product is null) return null;

        product.Name = productDto.Name;
        product.Price = productDto.Price;
        product.Category = productDto.Category;
        product.Image = productDto.Image;
        product.Likes = productDto.Likes;

        await _db.SaveChangesAsync();
        return _mapper.Map<ProductDto>(product);
    }

    public async Task<bool> DeleteProductAsync(string id)
    {
        var product = await _db.Products.FindAsync(id);
        if (product is null) return false;

        _db.Products.Remove(product);
        await _db.SaveChangesAsync();
        return true;
    }
}
