import { Link } from "react-router-dom";
import { Bed, Bath, Maximize, MapPin } from "lucide-react";
import { Property } from "../data/properties";
import { useTranslation } from "react-i18next";

interface PropertyCardProps {
  property: Property;
  index?: number;
}

const PropertyCard = ({ property, index = 0 }: PropertyCardProps) => {
  const { t } = useTranslation();

  const statusLabel =
    property.status === "For Sale"
      ? t("properties.status.for_sale")
      : property.status === "For Rent"
        ? t("properties.status.for_rent")
        : property.status;

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 border border-white/40">
      <Link to={`/properties/${property.id}`} className="block">
        <div className="relative overflow-hidden aspect-[4/3]">
          <img
            src={property.image}
            alt={property.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute top-4 left-4 flex gap-2">
            <div className="bg-anakiwa-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
              {property.type}
            </div>
            {statusLabel && (
              <div className="bg-ripe-lemon-500 text-anakiwa-950 text-xs font-semibold px-3 py-1 rounded-full">
                {statusLabel}
              </div>
            )}
          </div>
        </div>
        <div className="p-5">
          <p className="text-anakiwa-500 font-bold text-xl mb-1">
            {property.price}
          </p>
          <h3 className="text-xl font-semibold text-slate-800 mb-2">
            {property.title}
          </h3>
          <p className="text-gray-600 text-sm mb-4 flex items-center gap-1">
            <MapPin size={14} className="text-ripe-lemon-500" />
            {property.location}
          </p>
        <div className="flex items-center gap-4 text-sm text-gray-600 border-t border-white/30 pt-4">
            <span className="flex items-center gap-1">
              <Bed size={16} /> {property.beds}{" "}
              {t("properties.card_beds")}
            </span>
            <span className="flex items-center gap-1">
              <Bath size={16} /> {property.baths}{" "}
              {t("properties.card_baths")}
            </span>
            <span className="flex items-center gap-1">
              <Maximize size={16} /> {property.area}
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default PropertyCard;


