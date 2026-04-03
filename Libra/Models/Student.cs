using System.Collections;

namespace Libra.Models
{
    public class Student
    {
        public int StudentId { get; set; } // Primary Key
        public required string Name { get; set; }
        public string? Email { get; set; }

        // Navigation
        public required ICollection<Book> Books { get; set; }
        public required ICollection<Staff> Staffs { get; set; }
        public required ICollection<Department> Departments { get; set; }
    }
}
