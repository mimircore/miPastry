using Microsoft.AspNetCore.Mvc;
using System.Collections.Generic;

namespace MiPastry.Api.Controller
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProductsController : ControllerBase
    {
        // TODO: Здесь нужно произвести рефакторинг:
        // 1. Удалить _products и использовать IProductService.
        // 2. Добавить недостающие эндпоинты: POST (создание), PUT (обновление), DELETE (удаление).

        // Временные данные, чтобы фронт мог работать, пока что бд не подключена, но подключить надо будет в ближайшее время :t
        private static readonly List<object> _products = new List<object>
        {
            new { Id = 1, Name = "Strawberry Tart", Price = 6.00, Category = "Tarts", Image = "https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&q=80&w=600", Likes = 85 },
            new { Id = 2, Name = "Chocolate Cake", Price = 8.50, Category = "Cakes", Image = "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=600", Likes = 210 },
        };

        [HttpGet]
        public IActionResult GetProducts()
        {
            return Ok(_products);
        }
    }
}
