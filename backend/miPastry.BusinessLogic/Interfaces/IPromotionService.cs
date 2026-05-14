using miPastry.Model.Promotion;

namespace miPastry.BusinessLogic.Interfaces;

public interface IPromotionService
{
    Task<IEnumerable<PromotionDto>> GetAllAsync(CancellationToken ct = default);
    Task<PromotionDto?> GetByIdAsync(int id, CancellationToken ct = default);
    Task<PromotionDto?> GetByCodeAsync(string code, CancellationToken ct = default);
    Task<PromotionDto> CreateAsync(CreatePromotionDto dto, CancellationToken ct = default);
    Task<PromotionDto?> UpdateAsync(int id, UpdatePromotionDto dto, CancellationToken ct = default);
    Task<bool> DeleteAsync(int id, CancellationToken ct = default);
}
