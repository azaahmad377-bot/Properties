import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight } from 'lucide-react';

interface CTASectionProps {
  title?: string;
  description?: string;
  buttonText?: string;
  buttonLink?: string;
}

const CTASection = ({ 
    title,
    description,
    buttonText,
    buttonLink = "/contact"
}: CTASectionProps) => {
  const { t } = useTranslation();

  const defaultTitle = t("home.cta_title");
  const defaultDesc = t("home.cta_desc");
  const defaultButton = t("nav.contactUs");

  return (
    <section className="relative min-h-[60vh] text-center flex items-center bg-linear-to-b from-regen-st-blue-800 to-regen-st-blue-700 overflow-hidden">
          {/* subtle ambient glow */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-regen-st-blue-500/10 blur-3xl" />
          </div>
          <div className="container mx-auto px-4 lg:px-8 relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 uppercase tracking-tighter">{title || defaultTitle}</h2>
                <p className="text-base text-white/70 mb-8 max-w-2xl mx-auto">{description || defaultDesc}</p>
                <Link to={buttonLink}>
                   <button className="bg-anakiwa-400 hover:bg-anakiwa-300 text-anakiwa-950 font-bold px-8 py-3 rounded-xl transition-all active:scale-95 cursor-pointer shadow-lg shadow-black/20">
                     {buttonText || defaultButton}
                </button>
               </Link>
            </div>
    </section>
  );
};

export default CTASection;
