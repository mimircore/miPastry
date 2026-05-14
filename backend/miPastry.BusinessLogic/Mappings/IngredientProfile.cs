using AutoMapper;
using miPastry.Model.Ingredient;
using miPastry.Domain.Entities;

namespace miPastry.BusinessLogic.Mappings;

public class IngredientProfile : Profile
{
    public IngredientProfile()
    {
        CreateMap<Ingredient, IngredientDto>();
        CreateMap<CreateIngredientDto, Ingredient>();
        CreateMap<UpdateIngredientDto, Ingredient>();
    }
}
