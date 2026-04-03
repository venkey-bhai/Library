using Libra.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Drawing;

[ApiController]
[Route("api/[controller]")]
public class SlidesController : ControllerBase
{
    // ✅ GET ALL (Public)
    [HttpGet]
    public IActionResult GetAll()
    {
        return Ok(SlideRepository.GetAll());
    }

    // ✅ GET BY ID (Public)    
    [HttpGet("{id}")]
    public IActionResult GetById(int id)
    {
        var slide = SlideRepository.GetById(id);
        if (slide == null) return NotFound();
        return Ok(slide);
    }

    // 🔒 CREATE (Admin Only)
    [Authorize(Roles = "Admin")]
    [HttpPost]
    public IActionResult Create(Slide slide)
    {
        SlideRepository.Add(slide);
        return Ok(slide);
    }

    // 🔒 UPDATE (Admin Only)
    [Authorize(Roles = "Admin")]
    [HttpPut("{id}")]
    public IActionResult Update(int id, Slide slide)
    {
        SlideRepository.Update(id, slide);
        return Ok();
    }

    // 🔒 DELETE (Admin Only)
    [Authorize(Roles = "Admin")]
    [HttpDelete("{id}")]
    public IActionResult Delete(int id)
    {
        SlideRepository.Delete(id);
        return Ok();
    }
}