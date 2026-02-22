import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center">
          <h3 className="text-2xl font-display font-bold mb-4">
            Grad Dream Team Photography
          </h3>
          <p className="text-primary-foreground/80 mb-6">
            UCF Student Photographer &bull; Graduation Specialists &bull; Orlando, FL
          </p>
          <div className="flex items-center justify-center gap-2 text-sm text-primary-foreground/70 mb-4">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-ucf-gold fill-current" />
            <span>for fellow Knights</span>
          </div>
          <div className="pt-6 border-t border-primary-foreground/20">
            <p className="text-xs text-primary-foreground/60">
              &copy; 2024 Grad Dream Team UCF Photography. All rights reserved.
              Proudly serving the UCF community.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
