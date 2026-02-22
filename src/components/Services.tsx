import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Check, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Services = () => {
  const navigate = useNavigate();

  const packages = [
    {
      name: "Essential",
      price: 99,
      description: "Perfect for a quick, beautiful graduation shoot",
      popular: false,
      features: [
        "30-minute session",
        "1 campus location",
        "15 edited digital photos",
        "Online gallery access",
        "48-hour turnaround",
      ],
    },
    {
      name: "Golden",
      price: 199,
      description: "Our most popular package for the full experience",
      popular: true,
      features: [
        "60-minute session",
        "2 campus locations",
        "40 edited digital photos",
        "1 outfit change",
        "Online gallery access",
        "24-hour turnaround",
        "Group shots included",
      ],
    },
    {
      name: "Legacy",
      price: 349,
      description: "The ultimate graduation photography experience",
      popular: false,
      features: [
        "90-minute session",
        "3+ campus locations",
        "75+ edited digital photos",
        "Unlimited outfit changes",
        "Online gallery access",
        "Same-day preview photos",
        "Group & family shots",
        "Premium retouching",
        "Print-ready files",
      ],
    },
  ];

  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Our <span className="text-ucf-gold">Packages</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Choose the package that fits your graduation vision. Every package includes professional editing and digital delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.map((pkg) => (
            <Card
              key={pkg.name}
              className={`relative flex flex-col warm-shadow smooth-transition hover:gold-glow ${
                pkg.popular ? "border-ucf-gold ring-2 ring-ucf-gold/20 scale-[1.02]" : ""
              }`}
            >
              {pkg.popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-ucf-gold text-foreground font-bold px-4 py-1">
                  <Star className="w-3 h-3 mr-1 fill-current" />
                  Most Popular
                </Badge>
              )}

              <CardHeader className="text-center pb-4">
                <h3 className="text-2xl font-display font-bold">{pkg.name}</h3>
                <p className="text-sm text-muted-foreground mt-1">{pkg.description}</p>
                <div className="mt-4">
                  <span className="text-5xl font-bold">${pkg.price}</span>
                </div>
              </CardHeader>

              <Separator />

              <CardContent className="flex-1 pt-6">
                <ul className="space-y-3">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-ucf-gold flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter className="pt-4">
                <Button
                  className={`w-full font-bold text-lg py-6 ${
                    pkg.popular
                      ? "bg-ucf-gold hover:bg-ucf-gold/90 text-foreground shadow-lg shadow-ucf-gold/20 hover:shadow-ucf-gold/40"
                      : ""
                  }`}
                  variant={pkg.popular ? "default" : "outline"}
                  onClick={() => navigate(`/booking?package=${pkg.name}`)}
                >
                  Book {pkg.name}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
