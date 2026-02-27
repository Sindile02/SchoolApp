using Microsoft.EntityFrameworkCore;
using SchoolSystem.Domain.Entities;

namespace SchoolSystem.Infrastructure.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<User> Users => Set<User>();
    public DbSet<SchoolRegister> SchoolRegisters => Set<SchoolRegister>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<User>(e =>
        {
            e.HasKey(x => x.Id);
            e.HasIndex(x => x.Username).IsUnique();
            e.HasIndex(x => x.Email).IsUnique();
            e.Property(x => x.Username).HasMaxLength(50).IsRequired();
            e.Property(x => x.Email).HasMaxLength(100).IsRequired();
            e.Property(x => x.FullName).HasMaxLength(100).IsRequired();
            e.Property(x => x.Role).HasMaxLength(20).IsRequired();
        });

        modelBuilder.Entity<SchoolRegister>(e =>
        {
            e.HasKey(x => x.Id);
            e.HasIndex(x => x.StudentNumber).IsUnique();
            e.Property(x => x.StudentName).HasMaxLength(100).IsRequired();
            e.Property(x => x.StudentNumber).HasMaxLength(20).IsRequired();
            e.Property(x => x.Grade).HasMaxLength(20).IsRequired();
            e.Property(x => x.Section).HasMaxLength(10).IsRequired();
        });
    }
}
