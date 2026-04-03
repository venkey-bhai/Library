namespace Libra.Models
{
    public class Staff
    {
        public int StaffId { get; set; }
        public required string Name { get; set; }
        public required string Role { get; set; }

        // Foreign Key
        public int StudentId { get; set; }
        public required Student Student { get; set; }
    }
}
