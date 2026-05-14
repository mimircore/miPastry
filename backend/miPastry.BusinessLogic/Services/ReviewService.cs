using AutoMapper;
using miPastry.Model.Review;
using miPastry.BusinessLogic.Interfaces;
using miPastry.Domain.Entities;
using miPastry.DataAccess.Repositories;

namespace miPastry.BusinessLogic.Services;

public class ReviewService : IReviewService
{
    private readonly IRepository<Review> _repo;
    private readonly IMapper _mapper;

    public ReviewService(IRepository<Review> repo, IMapper mapper)
    {
        _repo = repo;
        _mapper = mapper;
    }

    public async Task<IEnumerable<ReviewDto>> GetAllAsync(CancellationToken ct = default)
    {
        var items = await _repo.GetAllAsync(ct: ct);
        return _mapper.Map<IEnumerable<ReviewDto>>(items);
    }

    public async Task<IEnumerable<ReviewDto>> GetByProductAsync(int productId, CancellationToken ct = default)
    {
        var items = await _repo.GetAllAsync(r => r.ProductId == productId, ct: ct);
        return _mapper.Map<IEnumerable<ReviewDto>>(items);
    }

    public async Task<ReviewDto?> GetByIdAsync(int id, CancellationToken ct = default)
    {
        var entity = await _repo.GetByIdAsync(id, ct: ct);
        return entity is null ? null : _mapper.Map<ReviewDto>(entity);
    }

    public async Task<ReviewDto> CreateAsync(CreateReviewDto dto, CancellationToken ct = default)
    {
        var entity = _mapper.Map<Review>(dto);
        entity.CreatedAt = DateTime.UtcNow;

        await _repo.AddAsync(entity, ct);
        await _repo.SaveChangesAsync(ct);
        return _mapper.Map<ReviewDto>(entity);
    }

    public async Task<ReviewDto?> UpdateAsync(int id, UpdateReviewDto dto, CancellationToken ct = default)
    {
        var entity = await _repo.GetByIdAsync(id, ct: ct);
        if (entity is null) return null;

        _mapper.Map(dto, entity);
        _repo.Update(entity);
        await _repo.SaveChangesAsync(ct);
        return _mapper.Map<ReviewDto>(entity);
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
