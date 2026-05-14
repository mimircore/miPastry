using miPastry.Model.Ingredient;

namespace miPastry.BusinessLogic.Interfaces;

public interface IIngredientService
{
    Task<IEnumerable<IngredientDto>> GetAllAsync(CancellationToken ct = default);
    Task<IngredientDto?> GetByIdAsync(int id, CancellationToken ct = default);
    Task<IngredientDto> CreateAsync(CreateIngredientDto dto, CancellationToken ct = default);
    Task<IngredientDto?> UpdateAsync(int id, UpdateIngredientDto dto, CancellationToken ct = default);
    Task<bool> DeleteAsync(int id, CancellationToken ct = default);
}
