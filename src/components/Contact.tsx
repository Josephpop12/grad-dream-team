import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Mail, Phone, MapPin, Instagram } from "lucide-react";
import { validateEmail, validateName, sanitizeInput } from "@/lib/validation";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const name = sanitizeInput(formData.name);
    const email = formData.email.trim();
    const message = sanitizeInput(formData.message);

    if (!validateName(name)) {
      toast.error("Please enter a valid name (2-50 characters, letters only)");
      return;
    }

    if (!validateEmail(email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    if (!message || message.length < 10) {
      toast.error("Please enter a message (at least 10 characters)");
      return;
    }

    setIsSubmitting(true);

    try {
      // Demo mode: simulate form submission
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast.success("Message sent! We'll get back to you within 24 hours.");
      setFormData({ name: "", email: "", phone: "", message: "" });
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-20 bg-secondary/30">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Get In <span className="text-ucf-gold">Touch</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Ready to book or have questions? We'd love to hear from you!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-display font-bold mb-6">Let's Connect</h3>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Whether you're ready to book your session or just want to chat about ideas,
                we're here for you. Drop us a message and we'll get back to you ASAP!
              </p>
            </div>

            <div className="space-y-4">
              <Card className="p-4 flex items-center gap-4 warm-shadow">
                <div className="w-10 h-10 bg-ucf-gold/10 rounded-lg flex items-center justify-center">
                  <Mail className="w-5 h-5 text-ucf-gold" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-medium">hello@graddreamteam.com</p>
                </div>
              </Card>

              <Card className="p-4 flex items-center gap-4 warm-shadow">
                <div className="w-10 h-10 bg-ucf-gold/10 rounded-lg flex items-center justify-center">
                  <Phone className="w-5 h-5 text-ucf-gold" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Phone</p>
                  <p className="font-medium">(407) 555-GRAD</p>
                </div>
              </Card>

              <Card className="p-4 flex items-center gap-4 warm-shadow">
                <div className="w-10 h-10 bg-ucf-gold/10 rounded-lg flex items-center justify-center">
                  <Instagram className="w-5 h-5 text-ucf-gold" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Instagram</p>
                  <p className="font-medium">@graddreamteam</p>
                </div>
              </Card>

              <Card className="p-4 flex items-center gap-4 warm-shadow">
                <div className="w-10 h-10 bg-ucf-gold/10 rounded-lg flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-ucf-gold" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Location</p>
                  <p className="font-medium">UCF Campus, Orlando, FL</p>
                </div>
              </Card>
            </div>
          </div>

          {/* Contact Form */}
          <Card className="p-8 warm-shadow">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  name="name"
                  placeholder="Your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="your.email@ucf.edu"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone (optional)</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="(407) 555-1234"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Tell us about what you're looking for..."
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  required
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-ucf-gold hover:bg-ucf-gold/90 text-foreground font-bold text-lg py-6 shadow-lg shadow-ucf-gold/20 hover:shadow-ucf-gold/40 transition-all duration-300"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;
