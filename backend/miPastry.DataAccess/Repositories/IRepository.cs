using System.Linq.Expressions;

namespace miPastry.DataAccess.Repositories;

public interface IRepository<T> where T : class
{
    Task<IReadOnlyList<T>> GetAllAsync(
        Expression<Func<T, bool>>? predicate = null,
        Func<IQueryable<T>, IQueryable<T>>? include = null,
        bool disableTracking = true,
        CancellationToken ct = default);

    Task<T?> GetByIdAsync(
        object id,
        Func<IQueryable<T>, IQueryable<T>>? include = null,
        CancellationToken ct = default);

    Task<T?> FindAsync(
        Expression<Func<T, bool>> predicate,
        Func<IQueryable<T>, IQueryable<T>>? include = null,
        bool disableTracking = true,
        CancellationToken ct = default);

    Task<T> AddAsync(T entity, CancellationToken ct = default);
    void Update(T entity);
    void Remove(T entity);

    Task<int> SaveChangesAsync(CancellationToken ct = default);
}
