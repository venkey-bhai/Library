using Libra.Models;
using System.Drawing;

public static class SlideRepository
{
    private static List<Slide> slides = new List<Slide>
    {
        new Slide { Id = 1, Title = "Intro", Points = new List<string> { "Welcome" } }
    };

    public static List<Slide> GetAll() => slides;

    public static Slide? GetById(int id)
    {
        return slides.FirstOrDefault(s => s.Id == id);
    }

    public static void Add(Slide slide)
    {
        slide.Id = slides.Max(s => s.Id) + 1;
        slides.Add(slide);
    }

    public static void Update(int id, Slide updatedSlide)
    {
        var slide = GetById(id);
        if (slide != null)
        {
            slide.Title = updatedSlide.Title;
            slide.Points = updatedSlide.Points;
        }
    }

    public static void Delete(int id)
    {
        var slide = GetById(id);
        if (slide != null)
            slides.Remove(slide);
    }
}