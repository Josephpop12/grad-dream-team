import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, Home, GraduationCap } from "lucide-react";

const PaymentSuccess = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary/30 px-6">
      <Card className="max-w-lg w-full p-8 md:p-12 text-center warm-shadow">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-green-600" />
        </div>

        <h1 className="text-3xl md:text-4xl font-display font-bold mb-4">
          Booking Confirmed!
        </h1>

        <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
          Your graduation photo session has been successfully booked.
          We'll send you a confirmation email with all the details within 24 hours.
        </p>

        <div className="bg-ucf-gold/10 border border-ucf-gold/20 rounded-lg p-6 mb-8">
          <GraduationCap className="w-8 h-8 text-ucf-gold mx-auto mb-3" />
          <h3 className="font-display font-semibold mb-2">What's Next?</h3>
          <ul className="text-sm text-muted-foreground space-y-2 text-left">
            <li>&#x2022; Check your email for booking confirmation</li>
            <li>&#x2022; We'll reach out to finalize location details</li>
            <li>&#x2022; Plan your outfits and props</li>
            <li>&#x2022; Show up and have an amazing time!</li>
          </ul>
        </div>

        <Button
          onClick={() => navigate("/")}
          className="bg-ucf-gold hover:bg-ucf-gold/90 text-foreground font-bold shadow-lg shadow-ucf-gold/20 hover:shadow-ucf-gold/40 transition-all duration-300"
        >
          <Home className="w-4 h-4 mr-2" />
          Return to Home
        </Button>
      </Card>
    </div>
  );
};

export default PaymentSuccess;
