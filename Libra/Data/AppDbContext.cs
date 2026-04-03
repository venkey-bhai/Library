using Microsoft.EntityFrameworkCore;
using Libra.Models; // change if your namespace is different

namespace Libra.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options)
            : base(options)
        {
        }

        public DbSet<Book> Books { get; set; }
        public DbSet<Student> Students { get; set; }
        public DbSet<Staff> Staffs { get; set; }
        public DbSet<Department> Departments { get; set; }
        public DbSet<IssueRecord> IssueRecords { get; set; }
        public DbSet<Slide> Slides { get; set; }
    }
}