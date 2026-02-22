import { Card } from "@/components/ui/card";
import { GraduationCap, Heart, Camera, MapPin } from "lucide-react";

const About = () => {
  const highlights = [{
    icon: <GraduationCap className="w-6 h-6" />,
    title: "Fellow UCF Knight",
    description: "Currently pursuing my degree at UCF, so I truly understand the significance of your graduation day."
  }, {
    icon: <Camera className="w-6 h-6" />,
    title: "Premium Experience",
    description: "All sessions include personalized attention, making your graduation photos stand out perfectly."
  }, {
    icon: <Heart className="w-6 h-6" />,
    title: "Personal Touch",
    description: "This isn't just a job for me - I genuinely care about capturing your special moment perfectly."
  }, {
    icon: <MapPin className="w-6 h-6" />,
    title: "Campus Expert",
    description: "I know all the best spots on and around campus for those perfect graduation photos."
  }];

  return (
    <section className="py-20 bg-secondary/30">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Why Choose a <span className="text-ucf-gold">Fellow Knight?</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            We're not just your photographer - We are classmates who understand exactly what this moment means to you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {highlights.map((highlight, index) => (
            <Card key={index} className="p-8 warm-shadow hover:gold-glow smooth-transition">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-ucf-gold/10 rounded-lg flex items-center justify-center text-ucf-gold">
                  {highlight.icon}
                </div>
                <div>
                  <h3 className="text-xl font-display font-semibold mb-3">{highlight.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{highlight.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <Card className="p-8 md:p-12 text-center bg-gradient-to-br from-ucf-gold/5 to-ucf-gold/10 border-ucf-gold/20">
          <h3 className="text-2xl md:text-3xl font-display font-bold mb-4">The 'Grad Dream Team' Guarantee</h3>
          <p className="text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            When you book with us, you're not just hiring a photographer - you're working with students who've walked in your shoes.
          </p>
        </Card>
      </div>
    </section>
  );
};

export default About;
