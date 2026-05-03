using System.ComponentModel.DataAnnotations;

namespace MiPastry.Api.Models;

public class Order
{
    [Key]
    public string Id { get; set; } = Guid.NewGuid().ToString();
    public string UserEmail { get; set; } = string.Empty;
    public string Items { get; set; } = "[]";
    public double Total { get; set; }
    public string Date { get; set; } = string.Empty;
}
