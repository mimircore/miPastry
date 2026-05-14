using miPastry.Model.Address;

namespace miPastry.BusinessLogic.Interfaces;

public interface IAddressService
{
    Task<IEnumerable<AddressDto>> GetAllAsync(CancellationToken ct = default);
    Task<IEnumerable<AddressDto>> GetByUserAsync(int userId, CancellationToken ct = default);
    Task<AddressDto?> GetByIdAsync(int id, CancellationToken ct = default);
    Task<AddressDto> CreateAsync(CreateAddressDto dto, CancellationToken ct = default);
    Task<AddressDto?> UpdateAsync(int id, UpdateAddressDto dto, CancellationToken ct = default);
    Task<bool> DeleteAsync(int id, CancellationToken ct = default);
}
