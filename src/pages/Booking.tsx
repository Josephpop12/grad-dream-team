import { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { ArrowLeft, Camera, Calendar, Clock } from "lucide-react";
import { validateEmail, validateName, sanitizeInput } from "@/lib/validation";
import Navigation from "@/components/Navigation";

const Booking = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const preselectedPackage = searchParams.get("package") || "";

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    package: preselectedPackage,
    date: "",
    time: "",
    location: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const firstName = sanitizeInput(formData.firstName);
    const lastName = sanitizeInput(formData.lastName);
    const email = formData.email.trim();

    if (!validateName(firstName) || !validateName(lastName)) {
      toast.error("Please enter valid first and last names");
      return;
    }

    if (!validateEmail(email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    if (!formData.package) {
      toast.error("Please select a package");
      return;
    }

    if (!formData.date) {
      toast.error("Please select a date");
      return;
    }

    setIsSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      toast.success("Booking submitted successfully!");
      navigate("/payment-success");
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="pt-24 pb-20">
        <div className="max-w-3xl mx-auto px-6">
          <Button
            variant="ghost"
            className="mb-6"
            onClick={() => navigate("/")}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>

          <div className="text-center mb-10">
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
              Book Your <span className="text-ucf-gold">Session</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Fill out the form below and we'll confirm your session within 24
              hours.
            </p>
          </div>

          <Card className="warm-shadow">
            <CardHeader className="text-center pb-2">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-ucf-gold/10 rounded-full mx-auto">
                <Camera className="w-4 h-4 text-ucf-gold" />
                <span className="text-sm font-medium text-ucf-gold">
                  Graduation Photo Session
                </span>
              </div>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input
                      id="firstName"
                      name="firstName"
                      placeholder="First name"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input
                      id="lastName"
                      name="lastName"
                      placeholder="Last name"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="(407) 555-1234"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Package</Label>
                  <Select
                    value={formData.package}
                    onValueChange={(value) =>
                      handleSelectChange("package", value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select a package" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Essential">
                        Essential - $99
                      </SelectItem>
                      <SelectItem value="Golden">Golden - $199</SelectItem>
                      <SelectItem value="Legacy">Legacy - $349</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="date">
                      <Calendar className="w-4 h-4 inline mr-1" />
                      Preferred Date
                    </Label>
                    <Input
                      id="date"
                      name="date"
                      type="date"
                      value={formData.date}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>
                      <Clock className="w-4 h-4 inline mr-1" />
                      Preferred Time
                    </Label>
                    <Select
                      value={formData.time}
                      onValueChange={(value) =>
                        handleSelectChange("time", value)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select a time" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="morning">
                          Morning (8am - 11am)
                        </SelectItem>
                        <SelectItem value="afternoon">
                          Afternoon (12pm - 3pm)
                        </SelectItem>
                        <SelectItem value="golden-hour">
                          Golden Hour (4pm - 6pm)
                        </SelectItem>
                        <SelectItem value="sunset">
                          Sunset (6pm - 7:30pm)
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location">Preferred Location (optional)</Label>
                  <Input
                    id="location"
                    name="location"
                    placeholder="e.g., Reflecting Pool, Memory Mall, Student Union..."
                    value={formData.location}
                    onChange={handleChange}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">
                    Additional Notes (optional)
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Any special requests, outfit plans, group size, etc."
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-ucf-gold hover:bg-ucf-gold/90 text-foreground font-bold text-lg py-6 shadow-lg shadow-ucf-gold/20 hover:shadow-ucf-gold/40 transition-all duration-300"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Submitting..." : "Book My Session"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
};

export default Booking;
