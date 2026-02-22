import { useState, useEffect } from "react";
import { GraduationCap } from "lucide-react";
import { useAdmin } from "@/hooks/useAdmin";

const LogoUpload = () => {
  const { isAdmin } = useAdmin();
  const [logoUrl, setLogoUrl] = useState<string | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("site_logo_url");
    if (saved) setLogoUrl(saved);
  }, []);

  if (!isAdmin && !logoUrl) {
    return (
      <div className="w-12 h-12 bg-ucf-gold/10 rounded-lg flex items-center justify-center">
        <GraduationCap className="w-7 h-7 text-ucf-gold" />
      </div>
    );
  }

  if (logoUrl) {
    return (
      <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
        <img src={logoUrl} alt="Logo" className="w-full h-full object-cover" />
      </div>
    );
  }

  return (
    <div className="w-12 h-12 bg-ucf-gold/10 rounded-lg flex items-center justify-center">
      <GraduationCap className="w-7 h-7 text-ucf-gold" />
    </div>
  );
};

export default LogoUpload;
