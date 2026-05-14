using AutoMapper;
using miPastry.Model.Category;
using miPastry.BusinessLogic.Interfaces;
using miPastry.Domain.Entities;
using miPastry.DataAccess.Repositories;

namespace miPastry.BusinessLogic.Services;

public class CategoryService : ICategoryService
{
    private readonly IRepository<Category> _repo;
    private readonly IMapper _mapper;

    public CategoryService(IRepository<Category> repo, IMapper mapper)
    {
        _repo = repo;
        _mapper = mapper;
    }

    public async Task<IEnumerable<CategoryDto>> GetAllAsync(CancellationToken ct = default)
    {
        var items = await _repo.GetAllAsync(ct: ct);
        return _mapper.Map<IEnumerable<CategoryDto>>(items);
    }

    public async Task<CategoryDto?> GetByIdAsync(int id, CancellationToken ct = default)
    {
        var entity = await _repo.GetByIdAsync(id, ct: ct);
        return entity is null ? null : _mapper.Map<CategoryDto>(entity);
    }

    public async Task<CategoryDto> CreateAsync(CreateCategoryDto dto, CancellationToken ct = default)
    {
        var entity = _mapper.Map<Category>(dto);
        await _repo.AddAsync(entity, ct);
        await _repo.SaveChangesAsync(ct);
        return _mapper.Map<CategoryDto>(entity);
    }

    public async Task<CategoryDto?> UpdateAsync(int id, UpdateCategoryDto dto, CancellationToken ct = default)
    {
        var entity = await _repo.GetByIdAsync(id, ct: ct);
        if (entity is null) return null;

        _mapper.Map(dto, entity);
        _repo.Update(entity);
        await _repo.SaveChangesAsync(ct);
        return _mapper.Map<CategoryDto>(entity);
    }

    public async Task<bool> DeleteAsync(int id, CancellationToken ct = default)
    {
        var entity = await _repo.GetByIdAsync(id, ct: ct);
        if (entity is null) return false;

        _repo.Remove(entity);
        await _repo.SaveChangesAsync(ct);
        return true;
    }
}
