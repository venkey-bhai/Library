namespace Libra.Models
{
    public class IssueRecord
    {
        public int IssueRecordId { get; set; }

        public int StudentId { get; set; }
        public required Student Student { get; set; }

        public int BookId { get; set; }

        public DateTime IssuedDate { get; set; }
        public DateTime? ReturnedDate { get; set; }
    }
}
