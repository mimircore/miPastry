using AutoMapper;
using miPastry.Model.Promotion;
using miPastry.BusinessLogic.Interfaces;
using miPastry.Domain.Entities;
using miPastry.DataAccess.Repositories;

namespace miPastry.BusinessLogic.Services;

public class PromotionService : IPromotionService
{
    private readonly IRepository<Promotion> _repo;
    private readonly IMapper _mapper;

    public PromotionService(IRepository<Promotion> repo, IMapper mapper)
    {
        _repo = repo;
        _mapper = mapper;
    }

    public async Task<IEnumerable<PromotionDto>> GetAllAsync(CancellationToken ct = default)
    {
        var items = await _repo.GetAllAsync(ct: ct);
        return _mapper.Map<IEnumerable<PromotionDto>>(items);
    }

    public async Task<PromotionDto?> GetByIdAsync(int id, CancellationToken ct = default)
    {
        var entity = await _repo.GetByIdAsync(id, ct: ct);
        return entity is null ? null : _mapper.Map<PromotionDto>(entity);
    }

    public async Task<PromotionDto?> GetByCodeAsync(string code, CancellationToken ct = default)
    {
        var entity = await _repo.FindAsync(p => p.Code == code, ct: ct);
        return entity is null ? null : _mapper.Map<PromotionDto>(entity);
    }

    public async Task<PromotionDto> CreateAsync(CreatePromotionDto dto, CancellationToken ct = default)
    {
        var entity = _mapper.Map<Promotion>(dto);
        await _repo.AddAsync(entity, ct);
        await _repo.SaveChangesAsync(ct);
        return _mapper.Map<PromotionDto>(entity);
    }

    public async Task<PromotionDto?> UpdateAsync(int id, UpdatePromotionDto dto, CancellationToken ct = default)
    {
        var entity = await _repo.GetByIdAsync(id, ct: ct);
        if (entity is null) return null;

        _mapper.Map(dto, entity);
        _repo.Update(entity);
        await _repo.SaveChangesAsync(ct);
        return _mapper.Map<PromotionDto>(entity);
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
