using AutoMapper;
using Microsoft.EntityFrameworkCore;
using miPastry.Model.Product;
using miPastry.BusinessLogic.Interfaces;
using miPastry.Domain.Entities;
using miPastry.DataAccess.Repositories;

namespace miPastry.BusinessLogic.Services;

public class ProductService : IProductService
{
    private readonly IRepository<Product> _products;
    private readonly IRepository<Ingredient> _ingredients;
    private readonly IMapper _mapper;

    public ProductService(
        IRepository<Product> products,
        IRepository<Ingredient> ingredients,
        IMapper mapper)
    {
        _products = products;
        _ingredients = ingredients;
        _mapper = mapper;
    }

    public async Task<IEnumerable<ProductDto>> GetAllAsync(CancellationToken ct = default)
    {
        var items = await _products.GetAllAsync(
            include: q => q.Include(p => p.Category).Include(p => p.Ingredients),
            ct: ct);
        return _mapper.Map<IEnumerable<ProductDto>>(items);
    }

    public async Task<ProductDto?> GetByIdAsync(int id, CancellationToken ct = default)
    {
        var entity = await _products.GetByIdAsync(
            id,
            include: q => q.Include(p => p.Category).Include(p => p.Ingredients),
            ct: ct);
        return entity is null ? null : _mapper.Map<ProductDto>(entity);
    }

    public async Task<ProductDto> CreateAsync(CreateProductDto dto, CancellationToken ct = default)
    {
        var entity = _mapper.Map<Product>(dto);

        if (dto.IngredientIds.Count > 0)
        {
            var picked = await _ingredients.GetAllAsync(
                i => dto.IngredientIds.Contains(i.Id), disableTracking: false, ct: ct);
            foreach (var i in picked) entity.Ingredients.Add(i);
        }

        await _products.AddAsync(entity, ct);
        await _products.SaveChangesAsync(ct);

        var fresh = await _products.GetByIdAsync(
            entity.Id,
            include: q => q.Include(p => p.Category).Include(p => p.Ingredients),
            ct: ct);
        return _mapper.Map<ProductDto>(fresh!);
    }

    public async Task<ProductDto?> UpdateAsync(int id, UpdateProductDto dto, CancellationToken ct = default)
    {
        var entity = await _products.GetByIdAsync(
            id,
            include: q => q.Include(p => p.Ingredients),
            ct: ct);
        if (entity is null) return null;

        _mapper.Map(dto, entity);

        entity.Ingredients.Clear();
        if (dto.IngredientIds.Count > 0)
        {
            var picked = await _ingredients.GetAllAsync(
                i => dto.IngredientIds.Contains(i.Id), disableTracking: false, ct: ct);
            foreach (var i in picked) entity.Ingredients.Add(i);
        }

        _products.Update(entity);
        await _products.SaveChangesAsync(ct);

        var fresh = await _products.GetByIdAsync(
            id,
            include: q => q.Include(p => p.Category).Include(p => p.Ingredients),
            ct: ct);
        return _mapper.Map<ProductDto>(fresh!);
    }

    public async Task<bool> DeleteAsync(int id, CancellationToken ct = default)
    {
        var entity = await _products.GetByIdAsync(id, ct: ct);
        if (entity is null) return false;

        _products.Remove(entity);
        await _products.SaveChangesAsync(ct);
        return true;
    }

    public async Task<ProductDto?> ToggleLikeAsync(int id, bool increment, CancellationToken ct = default)
    {
        var entity = await _products.GetByIdAsync(
            id,
            include: q => q.Include(p => p.Category).Include(p => p.Ingredients),
            ct: ct);
        if (entity is null) return null;

        if (increment) entity.Likes++;
        else if (entity.Likes > 0) entity.Likes--;

        _products.Update(entity);
        await _products.SaveChangesAsync(ct);

        return _mapper.Map<ProductDto>(entity);
    }
}
