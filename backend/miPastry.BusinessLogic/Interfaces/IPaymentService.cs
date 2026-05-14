using miPastry.Model.Payment;

namespace miPastry.BusinessLogic.Interfaces;

public interface IPaymentService
{
    Task<IEnumerable<PaymentDto>> GetAllAsync(CancellationToken ct = default);
    Task<PaymentDto?> GetByIdAsync(int id, CancellationToken ct = default);
    Task<PaymentDto?> GetByOrderAsync(int orderId, CancellationToken ct = default);
    Task<PaymentDto> CreateAsync(CreatePaymentDto dto, CancellationToken ct = default);
    Task<PaymentDto?> UpdateAsync(int id, UpdatePaymentDto dto, CancellationToken ct = default);
    Task<bool> DeleteAsync(int id, CancellationToken ct = default);
}
