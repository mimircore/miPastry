namespace miPastry.BusinessLogic.DTOs;

public class OrderDto
{
    public string Id { get; set; } = string.Empty;
    public string UserEmail { get; set; } = string.Empty;
    public string Items { get; set; } = string.Empty;
    public double Total { get; set; }
    public string Date { get; set; } = string.Empty;
}
