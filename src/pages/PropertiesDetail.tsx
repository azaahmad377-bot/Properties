import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import Layout from "../components/Layout";
import { HeroImageOverlay } from "../components/HeroImageOverlay";
import ImageGallery from "../components/ImageGallery";
import { properties } from "../data/properties";
import { Bed, Bath, Maximize, MapPin, ArrowLeft, Check } from "lucide-react";
import { useTranslation } from "react-i18next";

const PropertiesDetail = () => {
    const { id } = useParams();
    const { t } = useTranslation();
    const property = properties.find((p: any) => p.id === Number(id));
    const [galleryOpen, setGalleryOpen] = useState(false);
    const [galleryIndex, setGalleryIndex] = useState(0);

    const openGallery = (index: number) => {
        setGalleryIndex(index);
        setGalleryOpen(true);
    };

    const handleScheduleVisit = () => {
        const phoneNumber = "6287866242877"; // Ganti dengan nomor WhatsApp Anda
        const message = `Halo, saya tertarik dengan properti "${property.title}". Bisakah kita jadwalkan kunjungan?`;
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, "_blank");
    };

    if (!property) {
        return (
            <Layout>
                <div className="container mx-auto px-4 lg:px-8 py-20 text-center">
                    <h1 className="text-4xl font-bold mb-4">{t("propertiesDetail.not_found")}</h1>
                    <Link to="/properties">
                        <button className="bg-anakiwa-600 hover:bg-anakiwa-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors cursor-pointer">
                            {t("propertiesDetail.back_to_list")}
                        </button>
                    </Link>
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            {/* Hero Image */}
            <section className="relative min-h-[60vh] flex items-end">
                <img
                    src={property.image}
                    alt={property.title}
                    className="absolute inset-0 w-full h-full object-cover cursor-pointer"
                    onClick={() => property.images && property.images.length > 0 && openGallery(0)}
                />
                <HeroImageOverlay placement="bottom" className="h-[58%]" />
                <div className="relative z-10 container mx-auto px-4 lg:px-8 py-8 w-full">
                    <Link to="/properties" className="inline-flex items-center gap-2 text-white text-sm mb-4 hover:text-white transition-colors">
                        <ArrowLeft size={16} />
                        {t("propertiesDetail.back")}
                    </Link>
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
                        {property.title}
                    </h1>
                    <p className="flex items-center gap-2 text-white">
                        <MapPin size={16} />
                        {property.location}
                    </p>
                    {property.images && property.images.length > 0 && (
                        <p className="text-white/80 text-sm mt-2">
                        </p>
                    )}
                </div>
            </section>

            {/* Property Details ( di ambil dari halaman Properties.ts) */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                        <div className="lg:col-span-2">
                            <div className="mb-8">
                                <h2 className="text-3xl font-bold mb-4 text-neutral-800">{t("propertiesDetail.about_property")}</h2>
                               <p className="text-gray-800 leading-relaxed">
                                  {property.description}
                               </p>

                            </div>
                            {property.images && property.images.length > 0 && (
                                <div className="mb-8">
                                    <h2 className="text-2xl font-semibold mb-4">{t("propertiesDetail.photo_gallery")}</h2>
                                    <div className="relative cursor-pointer" onClick={() => openGallery(0)}>
                                        {/* Main image */}
                                        <img
                                            src={property.images[0].url}
                                            alt={property.images[0].description || property.title}
                                            className="w-full h-82 object-cover rounded-lg shadow-md"
                                        />
                                        
                                        {/* Stacked images overlay */} { /* section ini untuk menghilangkan mapping thumbnail */}
                                        <div className="absolute bottom-4 right-4 flex flex-col-reverse space-y-reverse space-y-1">
                                            {property.images.slice(1, Math.min(4, property.images.length)).map((img, index) => (
                                                <div
                                                    key={index}
                                                    className="w-16 h-16 border-2 border-white rounded-lg overflow-hidden shadow-lg transform hover:scale-105 transition-transform hidden"
                                                    style={{ marginTop: `${index * 8}px` }}
                                                >
                                                    <img
                                                        src={img.url}
                                                        alt={img.description || `Image ${index + 2}`}
                                                        className="w-full h-full object-cover"
                                                    />
                                                </div>
                                            ))}
                                            {property.images.length > 4 && (
                                                <div className="w-16 h-16 bg-black/70 border-2 border-white rounded-lg flex items-center justify-center text-white text-xs font-bold shadow-lg" style={{ marginTop: '24px' }}>
                                                    +{property.images.length - 4}
                                                </div>
                                            )}
                                        </div>
                                        
                                        {/* Click overlay */}
                                        <div className="absolute inset-0 bg-black/0 hover:bg-black/20 transition-colors rounded-lg flex items-center justify-center">
                                            <div className="opacity-0 hover:opacity-100 transition-opacity text-white text-lg font-medium">
                                                {t("propertiesDetail.view_all_photos", { count: property.images.length })}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                            <div className="grid grid-cols-3 gap-4 mb-8">
                                <div className="bg-anakiwa-50 border border-white/40 rounded-lg p-4 text-center">
                                    <Bed size={24} className="mx-auto mb-2 text-anakiwa-800" />
                                    <p className="text-sm font-medium">{property.beds} {t("propertiesDetail.bedrooms")}</p>
                                </div>
                                <div className="bg-anakiwa-50 border border-white/40 rounded-lg p-4 text-center">
                                    <Bath size={24} className="mx-auto mb-2 text-anakiwa-800" />
                                    <p className="text-sm font-medium">{property.baths} {t("propertiesDetail.bathrooms")}</p>
                                </div>
                                <div className="bg-anakiwa-50 border border-white/40 rounded-lg p-4 text-center">
                                    <Maximize size={24} className="mx-auto mb-2 text-anakiwa-800" />
                                    <p className="text-sm font-medium">{property.area}</p>
                                </div>
                            </div>

                            <div>
                                <h2 className="text-2xl font-semibold mb-4">{t("propertiesDetail.features_facilities")}</h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    {property.features.map((f, i) => (
                                        <div key={i} className="flex items-center gap-3 text-sm text-gray-600">
                                            <Check size={16} className="text-anakiwa-700 shrink-0" />
                                            {f}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-1">
                            <div className="bg-anakiwa-50 border border-white/40 rounded-lg shadow-lg shadow-black/10 p-6 sticky top-24">
                                <p className="text-anakiwa-800 text-3xl font-bold mb-2">{property.price}</p>
                                <p className="text-gray-600 mb-6">{property.type} • {property.area}</p>
                                <Link to="/contact" className="block w-full mb-3">
                                    <button className="w-full bg-anakiwa-600 hover:bg-anakiwa-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors cursor-pointer text-center">
                                        {t("propertiesDetail.contact_agent")}
                                    </button>
                                </Link>
                                <button
                                    onClick={handleScheduleVisit}
                                    className="w-full border-2 border-anakiwa-600 text-anakiwa-800 hover:bg-anakiwa-100 font-semibold py-3 px-6 rounded-lg transition-colors cursor-pointer text-center"
                                >
                                    {t("propertiesDetail.schedule_visit")}
                                </button>
                            <div className="mt-6 pt-6 border-t border-white/30 text-sm text-gray-600">
                                    <p>{t("propertiesDetail.need_help")}</p>
                                    <p className="font-semibold text-neutral-800">+62 812-3456-7890</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Image Gallery Modal */}
            {property.images && (
                <ImageGallery
                    images={property.images}
                    isOpen={galleryOpen}
                    onClose={() => setGalleryOpen(false)}
                    initialIndex={galleryIndex}
                />
            )}
        </Layout>
    );
};

export default PropertiesDetail;
