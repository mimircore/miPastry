using AutoMapper;
using miPastry.Model.Category;
using miPastry.Domain.Entities;

namespace miPastry.BusinessLogic.Mappings;

public class CategoryProfile : Profile
{
    public CategoryProfile()
    {
        CreateMap<Category, CategoryDto>();
        CreateMap<CreateCategoryDto, Category>();
        CreateMap<UpdateCategoryDto, Category>();
    }
}
