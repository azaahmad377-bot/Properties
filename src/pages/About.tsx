import Layout from "../components/Layout";
import { HeroImageOverlay } from "../components/HeroImageOverlay";
import CTASection from "../components/CTASection";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";

const About = () => {
  const { t } = useTranslation();

  const stats = [
    { value: "250+", label: t("home.stats_sold") || "Properti Terjual" },
    { value: "500+", label: t("home.stats_clients") || "Klien Puas" },
    { value: "10+", label: t("home.stats_experience") || "Tahun Pengalaman" },
    { value: "Berbasis di Bali", label: "" },
  ];

  const values = [
    {
      title: t("about.values.integrity.title") || "Integritas Utama",
      desc: t("about.values.integrity.desc") || "Kejujuran dan transparansi adalah fondasi dari setiap transaksi yang kami lakukan.",
    },
    {
      title: t("about.values.care.title") || "Layanan Personal",
      desc: t("about.values.care.desc") || "Kami mendengarkan kebutuhan unik Anda untuk menemukan properti yang benar-benar pas.",
    },
    {
      title: t("about.values.professionalism.title") || "Standar Premium",
      desc: t("about.values.professionalism.desc") || "Menyajikan listing terbaik dengan profesionalisme tinggi di setiap detail.",
    },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section
        className="relative min-h-[60vh] flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: "url('/src/assets/villa2/pool.jpeg')" }}
      >
        <HeroImageOverlay placement="center" />
        <div className="container mx-auto px-4 lg:px-16 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            {t("about.title")}
          </h1>
          <p className="text-base md:text-lg max-w-2xl text-white/90 mx-auto">
            {t("about.description")}
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-anakiwa-700 font-medium text-sm uppercase mb-2 block">
                {t("about.story_label")}
              </span>
              <h2 className="text-3xl font-bold mb-6">
                {t("about.story_heading")}
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed text-lg">
                <p>{t("about.story_paragraph1")}</p>
                <p>{t("about.story_paragraph2")}</p>
                <p>{t("about.story_paragraph3")}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 md:gap-8">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="bg-anakiwa-50 p-8 rounded-4xl shadow-xl shadow-black/10 border border-anakiwa-100 text-center group hover:bg-anakiwa-600 transition-all duration-500"
                >
                  <h3 className={`font-black text-anakiwa-800 mb-2 group-hover:text-white transition-colors duration-500 ${stat.value.length > 5 ? 'text-lg md:text-xl pt-4' : 'text-4xl md:text-5xl'}`}>
                    {stat.value}
                  </h3>
                  {stat.label && (
                    <p className="text-gray-500 text-xs font-bold uppercase tracking-widest group-hover:text-white/80 transition-colors duration-500">
                      {stat.label}
                    </p>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-anakiwa-700 font-medium text-sm uppercase">
              {t("about.values_label")}
            </span>
            <h2 className="text-3xl font-bold mt-2">
              {t("about.values_heading")}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-8 text-center shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300"
              >
                <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </Layout>
  );
};

export default About;
