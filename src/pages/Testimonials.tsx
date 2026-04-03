import Layout from "../components/Layout";
import { HeroImageOverlay } from "../components/HeroImageOverlay";
import CTASection from "../components/CTASection";
import { testimonials } from "../data/properties";
import { Quote } from "lucide-react";
import { useTranslation } from "react-i18next";

const Testimonials = () => {
  const { t } = useTranslation();

  return (
    <Layout>
      {/* Hero Section */}
      <section
        className="relative min-h-[50vh] flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: "url('/src/assets/villa2/pool.jpeg')" }}
      >
        <HeroImageOverlay placement="center" />
        <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            {t("testimonials.title")}
          </h1>
          <p className="text-base md:text-lg max-w-2xl text-white/90 mx-auto">
            {t("testimonials.hero_desc")}
          </p>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((item, i) => (
              <div
                key={i}
                className="bg-white p-8 rounded-2xl shadow-sm border border-anakiwa-100 relative hover:shadow-md transition-all duration-300"
              >
                <div className="flex gap-1 mb-4">
                  <Quote
                    size={15}
                    className="text-anakiwa-700 absolute left-6 top-3"
                  />
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-6 italic">
                  "{item.text}"
                </p>
                <div>
                  <p className="font-semibold text-neutral-800">{item.name}</p>
                  <p className="text-gray-600 text-sm">{item.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </Layout>
  );
};

export default Testimonials;
