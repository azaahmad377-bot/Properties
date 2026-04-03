import { useState } from 'react';
import Layout from "../components/Layout";
import { HeroImageOverlay } from "../components/HeroImageOverlay";
import PropertyCard from "../components/PropertyCard";
import { properties } from "../data/properties";
import { Search } from "lucide-react";
import CTASection from '../components/CTASection';
import { useTranslation } from 'react-i18next';

const Properties = () => {
    const [search, setSearch] = useState("");
    const [typeFilter, setTypeFilter] = useState<string>("all");
    const { t } = useTranslation();

    const types = ["all", ...Array.from(new Set(properties.map((p: any) => p.type)))];

    const filteredProperties = properties.filter((p: any) => {
        const title = p.title.toLowerCase();
        const location = p.location.toLowerCase();
        const query = search.toLowerCase();

        const matchesSearch = title.includes(query) || location.includes(query);
        const matchesType = typeFilter === "all" || p.type === typeFilter;

        return matchesSearch && matchesType;
    });

    return (
        <Layout>
            {/* Hero Section */}
             <section className="relative min-h-[60vh] flex items-center justify-center bg-cover bg-center"
                style={{ backgroundImage: "url('/public/rumah2.jpg')" }}>
                <HeroImageOverlay placement="center" />
                <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">{t("properties.title")}</h1>
                    <p className="text-base md:text-lg max-w-2xl text-white/90 mx-auto">
                        {t("properties.hero_desc")}
                    </p>
                </div>
            </section>

            {/* Filters Section */}
            <section className="py-8 bg-white border-b border-white/25 top-20 z-30">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="flex flex-col gap-4">
                        <div className="relative flex-1">
                            <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                            <input
                                type="text"
                                placeholder={t("properties.search_placeholder")}
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full pl-10 pr-4 py-3 bg-quicksand-50 border border-anakiwa-300 rounded-lg focus:ring-2 focus:ring-anakiwa-500 focus:border-transparent outline-none transition-all"
                            />
                        </div>
                        <div className="flex gap-2 flex-wrap">
                            {types.map((type: string) => (
                                <button
                                    key={type}
                                    onClick={() => setTypeFilter(type)}
                                    className={`px-4 py-2 rounded-lg text-sm font-medium cursor-pointer transition-colors ${
                                        typeFilter === type
                                            ? 'bg-anakiwa-500 text-white'
                                            : 'bg-quicksand-50 text-gray-700 hover:bg-anakiwa-100'
                                    }`}
                                >
                                    {type === "all"
                                        ? t("properties.filter_all")
                                        : t(`properties.types.${type.toLowerCase()}`)}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Properties Grid */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4 lg:px-8">
                    {filteredProperties.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {filteredProperties.map((property: any, i: number) => (
                                <PropertyCard key={property.id} property={property} index={i} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20">
                            <p className="text-gray-600 text-xl">{t("properties.no_properties")}</p>
                        </div>
                    )}
                </div>
            </section>

            <CTASection />
        </Layout>
    );
};

export default Properties;
