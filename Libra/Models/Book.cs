namespace Libra.Models
{
    public class Book
    {
        public int BookId { get; set; }
       public required string Title { get; set; }
        public required string Author { get; set; }
        public required string Type { get; set; }
       
        public bool IsAvailable { get; set; } = true;

        // Foreign Key
        public int StudentId { get; set; }
         public required Student Student { get; set; }
    }
}
