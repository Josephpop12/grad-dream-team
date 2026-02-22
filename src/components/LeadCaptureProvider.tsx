import { useState, useEffect, createContext, useContext, ReactNode } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { validateEmail } from "@/lib/validation";

interface LeadCaptureContextType {
  hasSubmitted: boolean;
}

const LeadCaptureContext = createContext<LeadCaptureContextType>({ hasSubmitted: false });

export const useLeadCapture = () => useContext(LeadCaptureContext);

export const LeadCaptureProvider = ({ children }: { children: ReactNode }) => {
  const [showPopup, setShowPopup] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const alreadySubmitted = localStorage.getItem("lead_captured");
    if (alreadySubmitted) {
      setHasSubmitted(true);
      return;
    }

    const timer = setTimeout(() => {
      setShowPopup(true);
    }, 30000);

    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateEmail(email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    setIsSubmitting(true);

    try {
      localStorage.setItem("lead_captured", "true");
      localStorage.setItem("lead_email", email);
      setHasSubmitted(true);
      setShowPopup(false);
      toast.success("Thanks! Check your inbox for your discount code.");
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <LeadCaptureContext.Provider value={{ hasSubmitted }}>
      {children}
      <Dialog open={showPopup && !hasSubmitted} onOpenChange={setShowPopup}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl font-display">
              Get <span className="text-ucf-gold">10% Off</span> Your Session!
            </DialogTitle>
            <DialogDescription>
              Join fellow Knights and get an exclusive discount on your graduation photo session.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              type="email"
              placeholder="your.email@ucf.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Button
              type="submit"
              className="w-full bg-ucf-gold hover:bg-ucf-gold/90 text-foreground font-bold"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Sending..." : "Claim My Discount"}
            </Button>
            <p className="text-xs text-muted-foreground text-center">
              No spam, ever. Just your discount code and session tips.
            </p>
          </form>
        </DialogContent>
      </Dialog>
    </LeadCaptureContext.Provider>
  );
};

export default LeadCaptureProvider;
