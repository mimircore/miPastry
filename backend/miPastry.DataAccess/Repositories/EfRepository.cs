using System.Linq.Expressions;
using Microsoft.EntityFrameworkCore;
using miPastry.DataAccess.Data;

namespace miPastry.DataAccess.Repositories;

public class EfRepository<T> : IRepository<T> where T : class
{
    private readonly AppDbContext _db;
    private readonly DbSet<T> _set;

    public EfRepository(AppDbContext db)
    {
        _db = db;
        _set = db.Set<T>();
    }

    public async Task<IReadOnlyList<T>> GetAllAsync(
        Expression<Func<T, bool>>? predicate = null,
        Func<IQueryable<T>, IQueryable<T>>? include = null,
        bool disableTracking = true,
        CancellationToken ct = default)
    {
        IQueryable<T> query = disableTracking ? _set.AsNoTracking() : _set;
        if (include is not null) query = include(query);
        if (predicate is not null) query = query.Where(predicate);
        return await query.ToListAsync(ct);
    }

    public async Task<T?> GetByIdAsync(
        object id,
        Func<IQueryable<T>, IQueryable<T>>? include = null,
        CancellationToken ct = default)
    {
        if (include is null)
            return await _set.FindAsync(new[] { id }, ct);

        var keyName = _db.Model.FindEntityType(typeof(T))!
            .FindPrimaryKey()!.Properties[0].Name;

        IQueryable<T> query = include(_set);
        return await query.FirstOrDefaultAsync(
            BuildKeyEquals(keyName, id), ct);
    }

    public async Task<T?> FindAsync(
        Expression<Func<T, bool>> predicate,
        Func<IQueryable<T>, IQueryable<T>>? include = null,
        bool disableTracking = true,
        CancellationToken ct = default)
    {
        IQueryable<T> query = disableTracking ? _set.AsNoTracking() : _set;
        if (include is not null) query = include(query);
        return await query.FirstOrDefaultAsync(predicate, ct);
    }

    public async Task<T> AddAsync(T entity, CancellationToken ct = default)
    {
        await _set.AddAsync(entity, ct);
        return entity;
    }

    public void Update(T entity) => _set.Update(entity);
    public void Remove(T entity) => _set.Remove(entity);

    public Task<int> SaveChangesAsync(CancellationToken ct = default) =>
        _db.SaveChangesAsync(ct);

    private static Expression<Func<T, bool>> BuildKeyEquals(string keyName, object id)
    {
        var p = Expression.Parameter(typeof(T), "e");
        var prop = Expression.Property(p, keyName);
        var convertedId = Expression.Constant(
            Convert.ChangeType(id, prop.Type), prop.Type);
        var body = Expression.Equal(prop, convertedId);
        return Expression.Lambda<Func<T, bool>>(body, p);
    }
}
