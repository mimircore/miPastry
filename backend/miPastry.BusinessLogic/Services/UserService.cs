using miPastry.BusinessLogic.Interfaces;
using miPastry.BusinessLogic.DTOs;
using miPastry.Infrastructure.Data;
using AutoMapper;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace miPastry.BusinessLogic.Services
{
    // TODO: Здесь нужно реализовать IUserService.
    // 1. Внедрить зависимости AppDbContext и IMapper через конструктор.
    // 2. Реализовать методы из IUserService, используя обращения к базе данных Entity Framework (вместо статических списков).
    // 3. Перенести сюда бизнес-логику (например, хеширование пароля BCrypt) из UserController.
    public class UserService : IUserService
    {
    }
}
