using Microsoft.AspNetCore.Mvc;
using miPastry.BusinessLogic.Interfaces;
using miPastry.BusinessLogic.DTOs;

namespace MiPastry.Api.Controller
{
    [Route("api/[controller]")]
    [ApiController]
    public class OrderController : ControllerBase
    {
        // TODO: Реализуй этот контроллер.
        // 1. Внедрить через конструктор IOrderService.
        // 2. Создать эндпоинты для полного CRUD (GET /all, GET /{id}, POST, PUT /{id}, DELETE /{id}).
        // 3. Вся логика работы с БД должна быть внутри IOrderService, контроллер только вызывает сервис и возвращает IActionResult.
    }
}
