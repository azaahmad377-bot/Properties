import { useState } from "react";
import Layout from "../components/Layout";
import { HeroImageOverlay } from "../components/HeroImageOverlay";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { useToast } from "../hooks/use-toast";
import { useTranslation } from "react-i18next";

const Contact = () => {
    const { toast } = useToast();
    const { t } = useTranslation();
    const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        toast({ title: t("contact.toast_title"), description: t("contact.toast_desc") });
        setForm({ name: "", email: "", phone: "", message: "" });
    };

    return (
        <Layout>
            {/* Hero Section */}
            <section className="relative min-h-[60vh] flex items-center justify-center bg-cover bg-center" 
                style={{ backgroundImage: "url('/src/assets/villa2/pool.jpeg')" }}>
                <HeroImageOverlay placement="center" />
                <div className="container mx-auto px-4 lg:px-16 relative z-10 text-center">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
                        {t("contact.title")}
                    </h1>
                    <p className="text-base md:text-lg text-white/90 leading-relaxed max-w-2xl mx-auto">
                        {t("contact.hero_desc")}
                    </p>
                </div>
            </section>

            {/* Contact Section */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4 lg:px-16">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                        {/* Contact Form */}
                        <div className="lg:col-span-7 bg-linear-to-br from-anakiwa-950 via-anakiwa-900 to-anakiwa-800 rounded-3xl shadow-2xl shadow-anakiwa-900/30 p-8 md:p-12">
                            <h2 className="text-3xl font-bold mb-2 text-white">{t("contact.send_message")}</h2>
                            <p className="text-anakiwa-300 text-sm mb-8">{t("contact.hero_desc")}</p>
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-anakiwa-300 uppercase tracking-widest ml-1">{t("contact.form_name")}</label>
                                    <input
                                        type="text"
                                        required
                                        value={form.name}
                                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                                        className="w-full px-4 py-4 bg-white/10 border border-white/15 rounded-xl text-sm text-white placeholder:text-white/40 focus:ring-2 focus:ring-anakiwa-400/60 focus:border-transparent transition-all outline-none"
                                        placeholder="Nama Lengkap"
                                    />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-anakiwa-300 uppercase tracking-widest ml-1">{t("contact.form_email")}</label>
                                        <input
                                            type="email"
                                            required
                                            value={form.email}
                                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                                            className="w-full px-4 py-4 bg-white/10 border border-white/15 rounded-xl text-sm text-white placeholder:text-white/40 focus:ring-2 focus:ring-anakiwa-400/60 focus:border-transparent transition-all outline-none"
                                            placeholder="Alamat Email"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-anakiwa-300 uppercase tracking-widest ml-1">{t("contact.form_phone")}</label>
                                        <input
                                            type="tel"
                                            value={form.phone}
                                            onChange={(e) => setForm({ ...form, phone: e.target.value })}
                                            className="w-full px-4 py-4 bg-white/10 border border-white/15 rounded-xl text-sm text-white placeholder:text-white/40 focus:ring-2 focus:ring-anakiwa-400/60 focus:border-transparent transition-all outline-none"
                                            placeholder="Nomor WhatsApp"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-anakiwa-300 uppercase tracking-widest ml-1">{t("contact.form_message")}</label>
                                    <textarea
                                        required
                                        value={form.message}
                                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                                        rows={5}
                                        className="w-full px-4 py-4 bg-white/10 border border-white/15 rounded-xl text-sm text-white placeholder:text-white/40 focus:ring-2 focus:ring-anakiwa-400/60 focus:border-transparent transition-all outline-none resize-none"
                                        placeholder="Ceritakan kebutuhan properti Anda..."
                                    />
                                </div>
                                <button type="submit" className="w-full bg-anakiwa-400 hover:bg-anakiwa-300 text-anakiwa-950 font-black py-4 px-8 rounded-xl transition-all flex items-center justify-center gap-3 shadow-xl shadow-black/20 active:scale-[0.98]">
                                    <Send size={18} />
                                    {t("contact.send_message")}
                                </button>
                            </form>
                        </div>

                        {/* Contact Info */}
                        <div className="lg:col-span-5 space-y-10">
                            <div>
                                <h2 className="text-3xl font-bold mb-8 text-anakiwa-800">{t("contact.contact_info")}</h2>
                                <div className="space-y-5">
                                    {[
                                        { icon: MapPin, title: t("contact.address_title"), detail: t("contact.address_detail") },
                                        { icon: Phone, title: t("contact.phone_title"), detail: t("contact.phone_detail") },
                                        { icon: Mail, title: t("contact.email_title"), detail: t("contact.email_detail") },
                                        { icon: Clock, title: t("contact.operational_title"), detail: t("contact.operational_detail") },
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-start gap-5 group p-5 rounded-2xl hover:bg-anakiwa-50 transition-colors duration-300 border border-transparent hover:border-anakiwa-100">
                                            <div className="w-12 h-12 bg-anakiwa-100 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-anakiwa-600 transition-colors duration-300">
                                                <item.icon size={20} className="text-anakiwa-700 group-hover:text-white transition-colors duration-300" />
                                            </div>
                                            <div className="pt-1">
                                                <h3 className="font-bold text-anakiwa-900 mb-1">{item.title}</h3>
                                                <p className="text-gray-500 text-sm leading-relaxed whitespace-pre-line">{item.detail}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Map Section */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4 lg:px-16">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <h2 className="text-3xl font-bold mb-4">{t("contact.map_title")}</h2>
                        <div className="h-1.5 w-20 bg-anakiwa-400 mx-auto rounded-full mb-6"></div>
                        <p className="text-gray-600">{t("contact.map_desc")}</p>
                    </div>
                    <div className="rounded-3xl overflow-hidden shadow-2xl shadow-black/10 border border-white/40">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3944.2171894334166!2d115.16902131476922!3d-8.689130891234567!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd25b5c5c5c5c5d%3A0x5c5c5c5c5c5c5c5c!2sBali%2C%20Indonesia!5e0!3m2!1sen!2sid!4v1234567890"
                            width="100%"
                            height="500"
                            style={{ border: 0 }}
                            allowFullScreen={true}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Lokasi Kami di Bali"
                        />
                    </div>
                </div>
            </section>
        </Layout>
    );
};

export default Contact;
