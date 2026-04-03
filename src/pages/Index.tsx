import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import PropertyCard from "../components/PropertyCard";
import { HeroImageOverlay } from "../components/HeroImageOverlay";
import { properties, services, testimonials } from "../data/properties";
import { CheckCircle, Users, Award, Search, MapPin, Home, ArrowRight } from "lucide-react";

const Index = () => {
  const { t } = useTranslation();

  const featuredProperties = properties.slice(0, 3);
  const featuredServices = services.slice(0, 3);
  const featuredTestimonials = testimonials.slice(0, 3);

  return (
    <Layout>
      <section className="relative min-h-[120vh] flex items-center pt-20">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transition-all duration-1000"
          style={{ backgroundImage: "url('/public/property.jpg')" }}
        >
          <HeroImageOverlay placement="bottom" />
        </div>

        <div className="container mx-auto px-4 lg:px-16 relative z-10">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-7xl lg:text-5xl font-black text-white leading-[1.1] mb-8 tracking-tighter uppercase">
                {t("home.hero_dream")}{" "}
                  {t("home.title").split(" ").slice(3).join(" ")}
              </h1>
              <p className="text-white text-lg md:text-xl mb-12 max-w-xl leading-relaxed font-medium">
                {t("home.hero_desc")}
              </p>
              
              {/* Quick Search Bar */}
              <div className="hidden md:flex items-center bg-laser-50/50 backdrop-blur-md p-2 rounded-2xl shadow-2xl max-w-2xl mb-12 group transition-all focus-within:ring-4 focus-within:ring-ripe-lemon-500/30">
                <div className="flex-1 flex items-center gap-3 px-4 border-r border-ripe-lemon-500/30">
                  <MapPin className="text-ripe-lemon-500" size={20} />
                  <input 
                    type="text" 
                    placeholder={t("properties.search_placeholder") || "Location..."}
                    className="w-full bg-transparent outline-none text-sm text-gray-800 font-bold"
                  />
                </div>
                <div className="flex-1 flex items-center gap-3 px-4">
                  <Home className="text-ripe-lemon-500" size={20} />
                  <select className="w-full bg-transparent outline-none text-sm text-gray-800 cursor-pointer font-bold">
                    <option value="">{t("properties.filter_type")}</option>
                    <option value="villa">{t("properties.types.villa")}</option>
                    <option value="house">{t("properties.types.house")}</option>
                  </select>
                </div>
                <Link to="/properties" className="bg-ripe-lemon-500 hover:bg-ripe-lemon-600 text-anakiwa-950 p-3 rounded-xl transition-all flex items-center gap-2 group-hover:scale-[1.02] font-black">
                  <Search size={18} />
                  <span className="font-white text-xs uppercase tracking-widest px-2">{t("properties.search_button")}</span>
                </Link>
              </div>

              <div className="flex flex-col sm:flex-row gap-5 md:hidden">
                <Link to="/properties">
                  <button className="bg-ripe-lemon-500 text-anakiwa-950 hover:bg-ripe-lemon-600 font-black px-10 py-5 rounded-xl transition-all shadow-xl shadow-black/10 flex items-center gap-2 group uppercase tracking-widest text-sm active:scale-95">
                    {t("home.explore")}
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats & Featured Properties Wrapper */}
      <div className="bg-white">
        {/* Stats Section */}
        <section className="relative -mt-14 md:-mt-16 z-20 px-4 lg:px-16">
          <div className="max-w-6xl mx-auto bg-white/90 backdrop-blur-md rounded-3xl border border-white/70 shadow-xl shadow-black/10">
            <div className="grid grid-cols-2 lg:grid-cols-4">
              {[
                { label: t("home.stats_sold") || "Properties Sold", value: "250+", icon: CheckCircle },
                { label: t("home.stats_clients") || "Happy Clients", value: "500+", icon: Users },
                { label: t("home.stats_experience") || "Years Experience", value: "10+", icon: Award },
                { label: "", value: t("home.stats_based"), icon: MapPin },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="flex flex-col items-center text-center p-6 md:p-8 lg:p-10 even:border-l even:border-white/70 md:border-l md:border-white/70 first:border-l-0"
                >
                  <div className="w-12 h-12 md:w-14 md:h-14 bg-regen-st-blue-100 rounded-2xl flex items-center justify-center mb-4">
                    <stat.icon className="text-anakiwa-900" size={24} />
                  </div>
                  {stat.value && (
                    <h4
                      className={`font-black text-anakiwa-900 mb-1 ${
                        stat.value.length > 5 ? "text-lg" : "text-3xl"
                      }`}
                    >
                      {stat.value}
                    </h4>
                  )}
                  <p className="text-gray-600 text-[11px] md:text-xs font-bold uppercase tracking-widest">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Properties */}
        <section className="py-24 border-b border-regen-st-blue-100/80">
          <div className="container mx-auto px-4 lg:px-16">
            <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
              <div className="max-w-xl">
                <span className="text-gray-400 font-bold text-sm tracking-widest uppercase mb-3 block">{t("home.premium_selection")}</span>
                <h2 className="text-3xl md:text-4xl font-bold text-anakiwa-800 leading-tight">
                  {t("home.featured_title")}
                </h2>
              </div>
              <Link
                to="/properties"
                className="group flex items-center gap-2 text-anakiwa-700 font-bold hover:text-ripe-lemon-600 transition-colors"
              >
                {t("home.view_all")}
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {featuredProperties.map((property, index) => (
                <PropertyCard key={property.id} property={property} index={index} />
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Why Choose Us Section */}
      <section className="py-24 bg-white border-b border-t border-regen-st-blue-100/80">
        <div className="container mx-auto px-4 lg:px-16">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-gray-400 font-bold text-sm tracking-widest uppercase mb-3 block">{t("home.why_label")}</span>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-anakiwa-700">{t("home.why_title")}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: t("home.why.features.market.title"), desc: t("home.why.features.market.desc") },
              { title: t("home.why.features.safe.title"), desc: t("home.why.features.safe.desc") },
              { title: t("home.why.features.personal.title"), desc: t("home.why.features.personal.desc") },
            ].map((feature, i) => (
              <div
                key={i}
                className="relative bg-regen-st-blue-50 p-10 rounded-3xl overflow-hidden group hover:-translate-y-1 transition-all duration-500 border border-regen-st-blue-100"
              >
                {/* Big number background */}
                <span className="absolute -top-4 -right-2 text-[8rem] font-black text-regen-st-blue-100 leading-none select-none group-hover:text-regen-st-blue-200 transition-colors duration-500">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="relative z-10">
                  <h3 className="text-xl font-bold mb-4 text-anakiwa-900">{feature.title}</h3>
                  <ul className="space-y-2">
                    {String(feature.desc).split(".").filter(Boolean).map((line, idx) => (
                      <li key={idx} className="relative pl-4 text-gray-600 text-sm leading-relaxed">
                        <span className="absolute left-0 top-2 h-1.5 w-1.5 rounded-full bg-anakiwa-400" />
                        {line.trim()}.
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-white border-b border-regen-st-blue-100/80">
        <div className="container mx-auto px-4 lg:px-16">
          <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
            <div className="max-w-xl">
              <span className="text-gray-400 font-bold text-sm tracking-widest uppercase mb-3 block">{t("home.services_label")}</span>
              <h2 className="text-3xl md:text-4xl font-bold text-anakiwa-700">
                {t("services.title")}
              </h2>
            </div>
            <Link
              to="/services"
                className="group flex items-center gap-2 text-anakiwa-700 font-bold hover:text-ripe-lemon-600 transition-colors"
            >
              {t("home.view_all")}
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="flex gap-8 overflow-x-auto pb-8 hide-scrollbar -mx-4 px-4 lg:mx-0 lg:px-0 snap-x snap-mandatory">
            {featuredServices.map((service) => (
              <Link
                key={service.key}
                to="/services"
                className="relative min-w-[300px] md:min-w-[350px] h-[450px] rounded-3xl shadow-lg overflow-hidden transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl"
              >
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-110"
                  style={{ backgroundImage: `url('${service.image}')` }}
                />
                <div className="absolute inset-0 bg-linear-to-t from-anakiwa-950/90 via-anakiwa-800/20 to-transparent" />

                <div className="relative h-full flex flex-col justify-end p-8">
                  <h3 className="text-2xl font-bold text-white mb-3">
                    {t(`services.list.${service.key}.title`)}
                  </h3>
                  <p className="text-sm text-white/80 line-clamp-3 mb-4 leading-relaxed">
                    {t(`services.list.${service.key}.description`)}
                  </p>
                  <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white group-hover:bg-white group-hover:text-anakiwa-700 transition-all">
                    <ArrowRight size={20} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Preview */}
      <section className="py-24 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 lg:px-16">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-anakiwa-500 font-bold text-sm tracking-widest uppercase mb-3 block">{t("home.testimonials_label")}</span>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-anakiwa-900">
              {t("testimonials.title")}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
            {/* Left small */}
            <div className="md:col-span-3 bg-anakiwa-50 border border-anakiwa-100 rounded-2xl p-6 flex flex-col justify-between gap-6">
              <p className="text-gray-600 text-sm italic leading-relaxed">
                "{featuredTestimonials[0]?.text}"
              </p>
              <div>
                <p className="font-bold text-anakiwa-600 text-sm">{featuredTestimonials[0]?.name}</p>
                <p className="text-gray-400 text-xs uppercase tracking-wider">{featuredTestimonials[0]?.role}</p>
              </div>
            </div>

            {/* Center featured */}
            <div className="md:col-span-6 bg-anakiwa-50 border border-anakiwa-200 rounded-3xl p-10 flex flex-col gap-6 shadow-sm">
              <span className="text-6xl text-anakiwa-300 font-black leading-none select-none">"</span>
              <p className="text-gray-700 text-lg leading-relaxed">
                {featuredTestimonials[1]?.text}
              </p>
              <div className="flex items-center gap-4 pt-4 border-t border-anakiwa-100 mt-auto">
                <div className="w-10 h-10 rounded-full bg-anakiwa-500 flex items-center justify-center text-white font-black text-sm shrink-0">
                  {featuredTestimonials[1]?.name?.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-anakiwa-900">{featuredTestimonials[1]?.name}</p>
                  <p className="text-gray-400 text-xs uppercase tracking-wider">{featuredTestimonials[1]?.role}</p>
                </div>
              </div>
            </div>

            {/* Right small */}
            <div className="md:col-span-3 bg-anakiwa-50 border border-anakiwa-100 rounded-2xl p-6 flex flex-col justify-between gap-6">
              <p className="text-gray-600 text-sm italic leading-relaxed">
                "{featuredTestimonials[2]?.text}"
              </p>
              <div>
                <p className="font-bold text-anakiwa-600 text-sm">{featuredTestimonials[2]?.name}</p>
                <p className="text-gray-400 text-xs uppercase tracking-wider">{featuredTestimonials[2]?.role}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section (Merged with Footer) */}
      <section className="relative pt-20 pb-0 overflow-hidden bg-white">
        <div className="absolute top-0 left-0 w-full overflow-hidden leading-0 transform rotate-180"></div>

        {/* Ambient background effects */}
        <div className="absolute inset-0 pointer-events-none opacity-40">
          <div className="absolute -top-24 -right-24 h-[520px] w-[520px] rounded-full  blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-anakiwa-400/20 blur-3xl" />
        </div>

        <div className="container mx-auto px-4 lg:px-16 relative pt-12 pb-24">
          <div className="rounded-[3rem] bg-regen-st-blue-50/80 backdrop-blur-md border border-regen-st-blue-100/80 shadow-2xl shadow-black/10 p-10 md:p-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* CTA Content */}
            <div className="lg:col-span-7 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-anakiwa-50 border border-anakiwa-100 text-anakiwa-800 text-[10px] font-black uppercase tracking-[0.3em] mb-10">
                <span className="w-2 h-2 rounded-full bg-ripe-lemon-400 animate-pulse" />
                {t("home.bottom_cta.badge")}
              </div>

              <h2 className="text-4xl md:text-5xl lg:text-7xl font-black text-anakiwa-950 leading-[1.1] mb-10">
                {t("home.bottom_cta.title_line1")} <br className="hidden md:block" />
                <span className="text-anakiwa-800">{t("home.bottom_cta.title_line2")}</span>
              </h2>
              
              <p className="text-anakiwa-950/70 text-lg md:text-xl max-w-2xl mx-auto lg:mx-0 leading-relaxed mb-12 font-medium">
                {t("home.bottom_cta.description")}
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-6">
                <Link
                  to="/contact"
                  className="group inline-flex items-center justify-center gap-3 font-black text-anakiwa-950"
                >
                  <span className="relative">
                    <span className="uppercase tracking-widest text-sm">{t("nav.contactUs")}</span>
                    <span className="absolute left-0 -bottom-1 h-[2px] w-full bg-ripe-lemon-400 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100" />
                  </span>
                  <ArrowRight size={20} className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/properties"
                  className="group inline-flex items-center justify-center gap-3 font-black text-anakiwa-950"
                >
                  <span className="relative">
                    <span className="uppercase tracking-widest text-sm">{t("home.bottom_cta.view_properties")}</span>
                    <span className="absolute left-0 -bottom-1 h-[2px] w-full bg-ripe-lemon-400 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100" />
                  </span>
                  <ArrowRight size={20} className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>

              <div className="mt-12 max-w-xl mx-auto lg:mx-0">
                <div className="grid grid-cols-3 overflow-hidden rounded-2xl border border-regen-st-blue-100/80 bg-white/60 backdrop-blur-sm divide-x divide-regen-st-blue-100/80">
                  {[
                    { label: t("home.bottom_cta.metrics.listing.label"), value: t("home.bottom_cta.metrics.listing.value") },
                    { label: t("home.bottom_cta.metrics.response.label"), value: t("home.bottom_cta.metrics.response.value") },
                    { label: t("home.bottom_cta.metrics.area.label"), value: t("home.bottom_cta.metrics.area.value") },
                  ].map((item, i) => (
                    <div key={i} className="px-5 py-4 text-center lg:text-left">
                      <p className="text-anakiwa-900 font-black text-2xl">{item.value}</p>
                      <p className="text-anakiwa-950/60 text-[10px] font-bold uppercase tracking-widest mt-1">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Newsletter Form */}
            <div className="lg:col-span-5">
              <div className="relative group">
                <div className="absolute -inset-1 bg-linear-to-r from-anakiwa-600/25 via-ripe-lemon-500/20 to-anakiwa-900/25 rounded-[3rem] blur opacity-30 group-hover:opacity-60 transition duration-1000"></div>
                
                <div className="relative bg-linear-to-br from-anakiwa-950 via-anakiwa-900 to-anakiwa-800 border border-white/15 p-12 md:p-14 rounded-[3rem] shadow-2xl shadow-black/20">
                  <h3 className="text-white font-black text-3xl mb-4">{t("home.bottom_cta.newsletter.title")}</h3>
                  <p className="text-white/60 text-base mb-10 leading-relaxed font-medium">
                    {t("home.bottom_cta.newsletter.description")}
                  </p>

                  <form className="space-y-5">
                    <div className="relative">
                      <input
                        type="email"
                        placeholder={t("home.bottom_cta.newsletter.email_placeholder")}
                        className="w-full bg-white/10 border border-white/20 rounded-2xl px-8 py-5 text-white placeholder:text-white/40 outline-none focus:ring-2 focus:ring-ripe-lemon-400/60 transition-all font-medium"
                        required
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-ripe-lemon-400 text-anakiwa-950 hover:bg-ripe-lemon-500 font-black px-8 py-5 rounded-2xl transition-all shadow-xl shadow-black/10 active:scale-[0.98]"
                    >
                      {t("home.bottom_cta.newsletter.subscribe")}
                    </button>
                  </form>

                  <div className="mt-12 space-y-5">
                    {[
                      t("home.bottom_cta.benefits.price"),
                      t("home.bottom_cta.benefits.location"),
                      t("home.bottom_cta.benefits.whatsapp"),
                    ].map((text, i) => (
                      <div key={i} className="flex items-center gap-4 text-white/70 text-sm font-medium">
                        <div className="w-6 h-6 rounded-full bg-ripe-lemon-400/20 flex items-center justify-center shrink-0">
                          <CheckCircle size={14} className="text-ripe-lemon-400" />
                        </div>
                        <span>{text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
            </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
