using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Filters;

namespace MiPastry.Api.Filters;

public class AdminModAttribute : ActionFilterAttribute
{
    public override void OnActionExecuting(ActionExecutingContext context)
    {
        var roleHeader = context.HttpContext.Request.Headers["X-User-Role"].FirstOrDefault();

        if (string.IsNullOrEmpty(roleHeader) || roleHeader.ToLower() != "admin")
        {
            context.Result = new ObjectResult(new { error = "Access denied. Admin role required." })
            {
                StatusCode = StatusCodes.Status403Forbidden
            };
            return;
        }

        base.OnActionExecuting(context);
    }
}
