using AutoMapper;
using miPastry.Model.Product;
using miPastry.Model.Shared;
using miPastry.Domain.Entities;

namespace miPastry.BusinessLogic.Mappings;

public class ProductProfile : Profile
{
    public ProductProfile()
    {
        CreateMap<Product, ProductDto>()
            .ForMember(d => d.Category, o => o.MapFrom(s =>
                s.Category != null
                    ? new IdNameDto { Id = s.Category.Id, Name = s.Category.Name }
                    : null))
            .ForMember(d => d.Ingredients, o => o.MapFrom(s =>
                s.Ingredients.Select(i => new IdNameDto { Id = i.Id, Name = i.Name })));

        CreateMap<CreateProductDto, Product>()
            .ForMember(d => d.Ingredients, o => o.Ignore());

        CreateMap<UpdateProductDto, Product>()
            .ForMember(d => d.Ingredients, o => o.Ignore());
    }
}
