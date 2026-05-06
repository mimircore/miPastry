using miPastry.Domain.Entities;

namespace miPastry.BusinessLogic.DTOs.Products;

public static class ProductMapper
{
    public static ProductResponseDto ToDto(this Product product)
    {
        return new ProductResponseDto
        {
            Id = product.Id,
            Name = product.Name,
            Price = product.Price,
            Category = product.Category,
            Image = product.Image,
            Likes = product.Likes
        };
    }

    public static Product ToEntity(this CreateProductDto dto)
    {
        return new Product
        {
            Id = Guid.NewGuid().ToString(),
            Name = dto.Name,
            Price = dto.Price,
            Category = dto.Category,
            Image = dto.Image,
            Likes = 0
        };
    }
}
