import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-regen-st-blue-700 text-ripe-lemon-500">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          <div className="space-y-4 lg:pr-6">
            <h3 className="text-2xl font-bold">
              RealEstate
            </h3>
            <p className="text-white text-sm leading-relaxed max-w-xs">
              {t("footer.description")}
            </p>
          </div>

          <div className="lg:pl-2">
            <h4 className="text-lg font-bold mb-6 text-ripe-lemon-500">{t("footer.company")}</h4>
            <div className="flex flex-col space-y-3">
              {[
                { label: t("nav.home"), path: "/" },
                { label: t("nav.services"), path: "/services" },
                { label: t("nav.properties"), path: "/properties" },
                { label: t("nav.about"), path: "/about" },
                { label: t("footer.contact"), path: "/contact" },
              ].map((item, index) => (
                <Link
                  key={index}
                  to={item.path}
                  className="text-sm text-white hover:text-ripe-lemon-500 hover:translate-x-2 transition-all duration-300 w-fit"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-ripe-lemon-500">{t("footer.contact")}</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3 text-sm text-white">
                <MapPin className="w-5 h-5 text-white shrink-0" />
                <span>{t("footer.address")}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-white">
                <Phone className="w-5 h-5 text-white shrink-0" />
                <span>{t("footer.phone")}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-white">
                <Mail className="w-5 h-5 text-white shrink-0" />
                <span>{t("footer.email")}</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-ripe-lemon-500">{t("footer.operational_hours")}</h4>
            <div className="space-y-3 text-sm text-white">
              <p>{t("footer.operational_weekdays")}</p>
              <p>{t("footer.operational_saturday")}</p>
              <p>{t("footer.operational_sunday")}</p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/20 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-white/70">
            {t("footer.copyright")}
          </p>
          <div className="flex items-center gap-6">
            {[
              { name: "Facebook", key: "facebook", href: "#" },
              { name: "Instagram", key: "instagram", href: "#" },
              { name: "Twitter", key: "twitter", href: "#" },
            ].map((social, index) => (
              <a
                key={index}
                href={social.href}
                className="text-white/70 hover:text-ripe-lemon-500 transition-colors duration-300 text-sm"
              >
                {t(`footer.social.${social.key}`)}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
