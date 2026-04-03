namespace Libra.Models
{
    public class Department
    {
        public int DepartmentId { get; set; }
        public required string Name { get; set; }

        // Foreign Key
        public int StudentId { get; set; }
        public required Student Student { get; set; }
    }
}
