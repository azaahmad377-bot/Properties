import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import { HeroImageOverlay } from "../components/HeroImageOverlay";
import CTASection from "../components/CTASection";
import { services } from "../data/properties";
import { useTranslation } from "react-i18next";
import { ArrowRight } from "lucide-react";

const Services = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const isDraggingRef = useRef(false as boolean);
  const startXRef = useRef(0 as number);
  const scrollLeftRef = useRef(0 as number);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!scrollRef.current) return;
    isDraggingRef.current = true;
    startXRef.current = e.pageX - scrollRef.current.offsetLeft;
    scrollLeftRef.current = scrollRef.current.scrollLeft;
  };

  const handleMouseLeave = () => {
    isDraggingRef.current = false;
  };

  const handleMouseUp = () => {
    isDraggingRef.current = false;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startXRef.current) * 1.1;
    scrollRef.current.scrollLeft = scrollLeftRef.current - walk;
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!scrollRef.current) return;
    isDraggingRef.current = true;
    startXRef.current = e.touches[0].pageX - scrollRef.current.offsetLeft;
    scrollLeftRef.current = scrollRef.current.scrollLeft;
  };

  const handleTouchEnd = () => {
    isDraggingRef.current = false;
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || !scrollRef.current) return;
    const x = e.touches[0].pageX - scrollRef.current.offsetLeft;
    const walk = (x - startXRef.current) * 1.1;
    scrollRef.current.scrollLeft = scrollLeftRef.current - walk;
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section
        className="relative min-h-[60vh] flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: "url('/src/assets/villa2/pool.jpeg')" }}
      >
        <HeroImageOverlay placement="center" />
        <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            {t("services.title")}
          </h1>
          <p className="text-base md:text-lg max-w-2xl text-white/90 mx-auto">
            {t("services.hero_desc")}
          </p>
        </div>
      </section>

      {/* Services Section - horizontal draggable gallery */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-bold">
              {t("services.title")}
            </h2>
          </div>

          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto pb-4 cursor-grab active:cursor-grabbing snap-x snap-mandatory hide-scrollbar"
            onMouseDown={handleMouseDown}
            onMouseLeave={handleMouseLeave}
            onMouseUp={handleMouseUp}
            onMouseMove={handleMouseMove}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onTouchMove={handleTouchMove}
          >
            {services.map((service, i) => (
              <div
                key={i}
                className="relative min-w-[280px] md:min-w-[320px] lg:min-w-[360px] h-[420px] rounded-2xl shadow-lg overflow-hidden bg-gray-900/5 snap-start transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl cursor-pointer"
                onClick={() => navigate("/services")}
              >
                {/* Background image full height with overlay */}
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage: `url('${service.image}')`,
                  }}
                />
                <div className="absolute inset-0 bg-linear-to-t from-anakiwa-950/80 via-anakiwa-900/40 to-anakiwa-800/10" />

                {/* Content aligned vertically (text area) */}
                <div className="relative h-full flex flex-col justify-between p-6">
                  <div className="space-y-3">
                    <span className="inline-block text-xs font-semibold tracking-widest uppercase text-white/80 bg-white/10 px-3 py-1 rounded-full">
                      {service.title}
                    </span>
                    <h3 className="text-2xl font-semibold text-white leading-snug">
                      {t(`services.list.${service.key}.title`)}
                    </h3>
                    <p className="text-sm text-gray-100/90 leading-relaxed line-clamp-4">
                      {t(`services.list.${service.key}.description`)}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    <span className="text-xs font-medium uppercase tracking-widest text-white/80">
                      {t("services.cta_label", { defaultValue: "Pelajari lebih lanjut" })}
                    </span>
                    <span className="w-9 h-9 rounded-full border border-white/60 flex items-center justify-center text-white text-xs bg-white/10 backdrop-blur-sm group-hover:bg-white group-hover:text-anakiwa-600 transition-all">
                      →
                    </span>
                  </div>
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

export default Services;
