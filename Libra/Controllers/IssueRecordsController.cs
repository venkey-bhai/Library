using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Libra.Data;
using Libra.Models;
using Microsoft.AspNetCore.Authorization;

namespace Libra.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class IssueRecordsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public IssueRecordsController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/IssueRecords
        [HttpGet]
        public async Task<ActionResult<IEnumerable<IssueRecord>>> GetIssueRecords()
        {
            return await _context.IssueRecords.Include(i => i.Student).ToListAsync();
        }

        // GET: api/IssueRecords/5
        [HttpGet("{id}")]
        public async Task<ActionResult<IssueRecord>> GetIssueRecord(int id)
        {
            var issueRecord = await _context.IssueRecords.Include(i => i.Student)
                                                         .FirstOrDefaultAsync(i => i.IssueRecordId == id);

            if (issueRecord == null)
            {
                return NotFound();
            }

            return issueRecord;
        }

        // POST: api/IssueRecords
        [HttpPost]
        public async Task<ActionResult<IssueRecord>> PostIssueRecord(IssueRecord issueRecord)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            // Verify that the student exists
            var student = await _context.Students.FindAsync(issueRecord.StudentId);
            if (student == null)
            {
                return BadRequest("Invalid StudentId");
            }

            // Set the issued date to now if not provided
            if (issueRecord.IssuedDate == default)
            {
                issueRecord.IssuedDate = DateTime.Now;
            }

            _context.IssueRecords.Add(issueRecord);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetIssueRecord), new { id = issueRecord.IssueRecordId }, issueRecord);
        }

        // PUT: api/IssueRecords/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutIssueRecord(int id, IssueRecord issueRecord)
        {
            if (id != issueRecord.IssueRecordId)
            {
                return BadRequest();
            }

            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            // Verify that the student exists
            var student = await _context.Students.FindAsync(issueRecord.StudentId);
            if (student == null)
            {
                return BadRequest("Invalid StudentId");
            }

            _context.Entry(issueRecord).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!IssueRecordExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }

            return NoContent();
        }

        // DELETE: api/IssueRecords/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteIssueRecord(int id)
        {
            var issueRecord = await _context.IssueRecords.FindAsync(id);
            if (issueRecord == null)
            {
                return NotFound();
            }

            _context.IssueRecords.Remove(issueRecord);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool IssueRecordExists(int id)
        {
            return _context.IssueRecords.Any(e => e.IssueRecordId == id);
        }
    }
}