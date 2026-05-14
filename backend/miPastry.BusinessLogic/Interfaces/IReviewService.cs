using miPastry.Model.Review;

namespace miPastry.BusinessLogic.Interfaces;

public interface IReviewService
{
    Task<IEnumerable<ReviewDto>> GetAllAsync(CancellationToken ct = default);
    Task<IEnumerable<ReviewDto>> GetByProductAsync(int productId, CancellationToken ct = default);
    Task<ReviewDto?> GetByIdAsync(int id, CancellationToken ct = default);
    Task<ReviewDto> CreateAsync(CreateReviewDto dto, CancellationToken ct = default);
    Task<ReviewDto?> UpdateAsync(int id, UpdateReviewDto dto, CancellationToken ct = default);
    Task<bool> DeleteAsync(int id, CancellationToken ct = default);
}
