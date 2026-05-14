using AutoMapper;
using miPastry.Model.Payment;
using miPastry.BusinessLogic.Interfaces;
using miPastry.Domain.Entities;
using miPastry.DataAccess.Repositories;

namespace miPastry.BusinessLogic.Services;

public class PaymentService : IPaymentService
{
    private readonly IRepository<Payment> _repo;
    private readonly IMapper _mapper;

    public PaymentService(IRepository<Payment> repo, IMapper mapper)
    {
        _repo = repo;
        _mapper = mapper;
    }

    public async Task<IEnumerable<PaymentDto>> GetAllAsync(CancellationToken ct = default)
    {
        var items = await _repo.GetAllAsync(ct: ct);
        return _mapper.Map<IEnumerable<PaymentDto>>(items);
    }

    public async Task<PaymentDto?> GetByIdAsync(int id, CancellationToken ct = default)
    {
        var entity = await _repo.GetByIdAsync(id, ct: ct);
        return entity is null ? null : _mapper.Map<PaymentDto>(entity);
    }

    public async Task<PaymentDto?> GetByOrderAsync(int orderId, CancellationToken ct = default)
    {
        var entity = await _repo.FindAsync(p => p.OrderId == orderId, ct: ct);
        return entity is null ? null : _mapper.Map<PaymentDto>(entity);
    }

    public async Task<PaymentDto> CreateAsync(CreatePaymentDto dto, CancellationToken ct = default)
    {
        var entity = _mapper.Map<Payment>(dto);
        entity.PaidAt = DateTime.UtcNow;

        await _repo.AddAsync(entity, ct);
        await _repo.SaveChangesAsync(ct);
        return _mapper.Map<PaymentDto>(entity);
    }

    public async Task<PaymentDto?> UpdateAsync(int id, UpdatePaymentDto dto, CancellationToken ct = default)
    {
        var entity = await _repo.GetByIdAsync(id, ct: ct);
        if (entity is null) return null;

        _mapper.Map(dto, entity);
        _repo.Update(entity);
        await _repo.SaveChangesAsync(ct);
        return _mapper.Map<PaymentDto>(entity);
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
