using AutoMapper;
using miPastry.Model.Address;
using miPastry.BusinessLogic.Interfaces;
using miPastry.Domain.Entities;
using miPastry.DataAccess.Repositories;

namespace miPastry.BusinessLogic.Services;

public class AddressService : IAddressService
{
    private readonly IRepository<Address> _repo;
    private readonly IMapper _mapper;

    public AddressService(IRepository<Address> repo, IMapper mapper)
    {
        _repo = repo;
        _mapper = mapper;
    }

    public async Task<IEnumerable<AddressDto>> GetAllAsync(CancellationToken ct = default)
    {
        var items = await _repo.GetAllAsync(ct: ct);
        return _mapper.Map<IEnumerable<AddressDto>>(items);
    }

    public async Task<IEnumerable<AddressDto>> GetByUserAsync(int userId, CancellationToken ct = default)
    {
        var items = await _repo.GetAllAsync(a => a.UserId == userId, ct: ct);
        return _mapper.Map<IEnumerable<AddressDto>>(items);
    }

    public async Task<AddressDto?> GetByIdAsync(int id, CancellationToken ct = default)
    {
        var entity = await _repo.GetByIdAsync(id, ct: ct);
        return entity is null ? null : _mapper.Map<AddressDto>(entity);
    }

    public async Task<AddressDto> CreateAsync(CreateAddressDto dto, CancellationToken ct = default)
    {
        var entity = _mapper.Map<Address>(dto);
        await _repo.AddAsync(entity, ct);
        await _repo.SaveChangesAsync(ct);
        return _mapper.Map<AddressDto>(entity);
    }

    public async Task<AddressDto?> UpdateAsync(int id, UpdateAddressDto dto, CancellationToken ct = default)
    {
        var entity = await _repo.GetByIdAsync(id, ct: ct);
        if (entity is null) return null;

        _mapper.Map(dto, entity);
        _repo.Update(entity);
        await _repo.SaveChangesAsync(ct);
        return _mapper.Map<AddressDto>(entity);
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
