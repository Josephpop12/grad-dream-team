import { Button } from "@/components/ui/button";
import { GraduationCap, Camera, ArrowRight } from "lucide-react";

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-primary/80 to-primary/60" />

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-ucf-gold/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-ucf-gold/5 rounded-full blur-3xl" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-ucf-gold/20 border border-ucf-gold/30 rounded-full mb-8">
          <GraduationCap className="w-4 h-4 text-ucf-gold" />
          <span className="text-sm font-medium text-ucf-gold">UCF Class of 2025</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-display font-bold text-primary-foreground mb-6 leading-tight">
          Capture Your{" "}
          <span className="text-ucf-gold">Golden</span>
          <br />
          Moment
        </h1>

        <p className="text-xl md:text-2xl text-primary-foreground/80 max-w-3xl mx-auto mb-10 leading-relaxed">
          Professional graduation photography by fellow UCF students who understand
          exactly what this milestone means to you.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            size="lg"
            onClick={() => scrollToSection("services")}
            className="bg-ucf-gold hover:bg-ucf-gold/90 text-foreground font-bold text-lg px-8 py-6 shadow-lg shadow-ucf-gold/20 hover:shadow-ucf-gold/40 transition-all duration-300 group"
          >
            <Camera className="w-5 h-5 mr-2" />
            Book Your Session
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>

          <Button
            size="lg"
            variant="outline"
            onClick={() => scrollToSection("portfolio")}
            className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 font-semibold text-lg px-8 py-6"
          >
            View Portfolio
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 mt-16 pt-8 border-t border-primary-foreground/10">
          <div>
            <div className="text-3xl md:text-4xl font-bold text-ucf-gold">500+</div>
            <div className="text-sm text-primary-foreground/60 mt-1">Happy Graduates</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-ucf-gold">5.0</div>
            <div className="text-sm text-primary-foreground/60 mt-1">Star Rating</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-ucf-gold">48hr</div>
            <div className="text-sm text-primary-foreground/60 mt-1">Delivery Time</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
