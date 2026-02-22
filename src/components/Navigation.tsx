import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Menu, X, User, LogOut } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import LogoUpload from "./LogoUpload";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, signOut } = useAuth();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  const navigationItems = [
    { name: "Home", id: "hero" },
    { name: "Pricing", id: "services" },
    { name: "Portfolio", id: "portfolio" },
    { name: "Testimonials", id: "testimonials" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-24 max-w-full">
          <div className="flex items-center gap-4 min-w-0 flex-shrink-0">
            <LogoUpload />
            <div className="flex flex-col">
              <span className="text-2xl font-bold bg-gradient-to-r from-foreground via-ucf-gold/50 to-foreground bg-clip-text text-transparent tracking-wide leading-tight">
                Grad Dream Team
              </span>
              <span className="text-xs text-ucf-gold font-medium tracking-widest opacity-90 -mt-1">
                UCF PHOTOGRAPHY
              </span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6 flex-shrink-0">
            {navigationItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-muted-foreground hover:text-foreground smooth-transition font-medium"
              >
                {item.name}
              </button>
            ))}

            <Button
              onClick={() => scrollToSection("services")}
              className="bg-ucf-gold hover:bg-ucf-gold/90 text-foreground font-bold shadow-lg shadow-ucf-gold/20 hover:shadow-ucf-gold/40 transition-all duration-300"
            >
              Book Now
            </Button>

            {user && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="flex items-center gap-2 opacity-50"
                  >
                    <User className="w-4 h-4" />
                    <span className="hidden lg:inline">
                      {user.user_metadata?.first_name || "Account"}
                    </span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => signOut()}>
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>

          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-4">
              {navigationItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-left text-muted-foreground hover:text-foreground smooth-transition font-medium py-2"
                >
                  {item.name}
                </button>
              ))}
              <Button
                onClick={() => scrollToSection("services")}
                className="bg-ucf-gold hover:bg-ucf-gold/90 text-foreground font-bold mt-2 shadow-lg shadow-ucf-gold/20 hover:shadow-ucf-gold/40 transition-all duration-300"
              >
                Book Now
              </Button>
              {user && (
                <Button
                  variant="ghost"
                  onClick={() => signOut()}
                  className="justify-start text-left mt-2 opacity-50"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
