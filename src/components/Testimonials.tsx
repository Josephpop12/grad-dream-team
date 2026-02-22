import { Card } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Maria Rodriguez",
    year: "Class of 2024",
    quote: "The Grad Dream Team made my graduation photos absolutely perfect! They knew all the best spots on campus and made the whole experience so fun.",
    initials: "MR",
    rating: 5,
  },
  {
    name: "James Thompson",
    year: "Class of 2024",
    quote: "As a fellow UCF student, they really understood what I wanted. The photos turned out amazing and my family couldn't stop sharing them!",
    initials: "JT",
    rating: 5,
  },
  {
    name: "Ashley Chen",
    year: "Class of 2024",
    quote: "I was nervous about my session but they made me feel so comfortable. The turnaround time was incredible - I had my photos the next day!",
    initials: "AC",
    rating: 5,
  },
  {
    name: "David Williams",
    year: "Class of 2024",
    quote: "Best decision I made for my graduation. The Golden package was worth every penny. The group shots with my friends are my favorite photos ever.",
    initials: "DW",
    rating: 5,
  },
  {
    name: "Sofia Patel",
    year: "Class of 2025",
    quote: "They captured exactly the vibe I was going for. Professional, fun, and the UCF spirit really shines through in every photo.",
    initials: "SP",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            What Our <span className="text-ucf-gold">Knights</span> Say
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Don't just take our word for it - hear from fellow UCF graduates.
          </p>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
                <Card className="p-6 h-full warm-shadow hover:gold-glow smooth-transition">
                  <div className="flex items-center gap-3 mb-4">
                    <Avatar>
                      <AvatarFallback className="bg-ucf-gold/20 text-ucf-gold font-bold">
                        {testimonial.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h4 className="font-semibold">{testimonial.name}</h4>
                      <p className="text-sm text-muted-foreground">{testimonial.year}</p>
                    </div>
                  </div>

                  <div className="flex gap-1 mb-3">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-ucf-gold fill-current" />
                    ))}
                  </div>

                  <p className="text-muted-foreground leading-relaxed">{testimonial.quote}</p>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex" />
          <CarouselNext className="hidden md:flex" />
        </Carousel>
      </div>
    </section>
  );
};

export default Testimonials;
