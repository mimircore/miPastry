using AutoMapper;
using miPastry.Model.Ingredient;
using miPastry.BusinessLogic.Interfaces;
using miPastry.Domain.Entities;
using miPastry.DataAccess.Repositories;

namespace miPastry.BusinessLogic.Services;

public class IngredientService : IIngredientService
{
    private readonly IRepository<Ingredient> _repo;
    private readonly IMapper _mapper;

    public IngredientService(IRepository<Ingredient> repo, IMapper mapper)
    {
        _repo = repo;
        _mapper = mapper;
    }

    public async Task<IEnumerable<IngredientDto>> GetAllAsync(CancellationToken ct = default)
    {
        var items = await _repo.GetAllAsync(ct: ct);
        return _mapper.Map<IEnumerable<IngredientDto>>(items);
    }

    public async Task<IngredientDto?> GetByIdAsync(int id, CancellationToken ct = default)
    {
        var entity = await _repo.GetByIdAsync(id, ct: ct);
        return entity is null ? null : _mapper.Map<IngredientDto>(entity);
    }

    public async Task<IngredientDto> CreateAsync(CreateIngredientDto dto, CancellationToken ct = default)
    {
        var entity = _mapper.Map<Ingredient>(dto);
        await _repo.AddAsync(entity, ct);
        await _repo.SaveChangesAsync(ct);
        return _mapper.Map<IngredientDto>(entity);
    }

    public async Task<IngredientDto?> UpdateAsync(int id, UpdateIngredientDto dto, CancellationToken ct = default)
    {
        var entity = await _repo.GetByIdAsync(id, ct: ct);
        if (entity is null) return null;

        _mapper.Map(dto, entity);
        _repo.Update(entity);
        await _repo.SaveChangesAsync(ct);
        return _mapper.Map<IngredientDto>(entity);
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
