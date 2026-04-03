export interface Property {
  id: number;
  title: string;
  location: string;
  price: string;
  beds: number;
  baths: number;
  area: string;
  image: string;
  type: string;
  status?: string;
  description?: string;
  features: string[];
  images?: { url: string; description?: string }[];
}

export const properties: Property[] = [
  {
    id: 1,
    title: "Villa in Padang Linjong",
    location: "Padang Linjong, Bali",
    price: "Rp 10.941.661.756",
    beds: 5,
    baths: 5,
    area: "330 m²",
    image: "/src/assets/fotovilla.jpeg",
    type: "Villa",
    status: "For Sale",
    description: "Experience elevated island living with this exclusive 5 Bedrooms luxury villa in Prime location of Padang Linjong street. Thoughfully designed with modern tropical aestetics. This villa offer specious open - enclosed living, lush garden surroundings, and premium finishes throughout. Perfect as private residence or a high-end rental property, this villa blends style, comfort, and investment potential all just minutes from Canggu’s best cafes, beaches and cultural hotspots.",
    features: [
      "5 Bedrooms",
      "5 Bathrooms", 
      "2 Kitchens",
      "2 Living Rooms",
      "Land Size: 270 Sqm",
      "Building Size: 330 Sqm",
      "Private Swimming Pool",
      "Garden",
      "Rooftop Area", 
      "2 washing mechine",
      "2 bathub",
      "1 BBQ ",
    ],
    images: [
      { url: "/src/assets/pool.jpeg" },
      { url: "/src/assets/alatdapur.jpeg" },
      { url: "/src/assets/alatdaput.jpeg" },
      { url: "/src/assets/bbq.jpeg" },
      { url: "/src/assets/dapur.jpeg" },
      { url: "/src/assets/dapur1.jpeg" },
      { url: "/src/assets/diningroom.jpeg" },
      { url: "/src/assets/diningroom1.jpeg" },
      { url: "/src/assets/diningroom2.jpeg" },
      { url: "/src/assets/diningroom3.jpeg" },
      { url: "/src/assets/halaman.jpeg" },
      { url: "/src/assets/kamarmandi.jpeg" },
      { url: "/src/assets/kamarmandi1.jpeg" },
      { url: "/src/assets/kamarmandi2.jpeg" },
      { url: "/src/assets/toilet.jpeg" },
      { url: "/src/assets/kamartidur.jpeg" },
      { url: "/src/assets/kamartidur1.jpeg" },
      { url: "/src/assets/kamartidur2.jpeg" },
      { url: "/src/assets/kamartidur3.jpeg" },
      { url: "/src/assets/kursiluar.jpeg" },
      { url: "/src/assets/lantai2.1.jpeg" },
      { url: "/src/assets/lantai2.jpeg" },
      { url: "/src/assets/livingroom.jpeg" },
      { url: "/src/assets/livingroom1.jpeg" },
      { url: "/src/assets/livingroom2.jpeg" },
      { url: "/src/assets/mesinkopi.jpeg" },
      { url: "/src/assets/pool1.jpeg" },
      { url: "/src/assets/tempatsantai.jpeg" },
      { url: "/src/assets/tempatsantai1.jpeg" },
      { url: "/src/assets/viewallbagunan.jpeg" },
    ]
  },
  {
    id: 2,
    title: "Villa in Canggu",
    location: "Canggu, Bali",
    price: "Rp 8.324.248.496",
    beds: 3,
    baths: 3,
    area: "200 m²",
    image: "/src/assets/villa2/viewfromoutside3.jpeg",
    type: "Villa",
    status: "For Sale",
    description: "Discover a modern 3 bedrooms leasehold villa in heart of Canggu, available until 2048. Strategically located in one of Bali’s famous neighborhoods, this turnkey property is designed to deliver exceptional returns with minimal hassle. Weather you ‘re an investor seeking high rental yields or an expat searching for stylish, ready to live home, this villa offers the perfect blend of lifestyle and value.",
    features: [
      "2 Storey",
      "3 Bedrooms",
      "3 Bathrooms",
      "Enclosed Kitchen",
      "Enclosed Living Room",
      "Private Swimming Pool",
      "BBQ Grill",
      "Washing Machine",
      "Kitchen Set",
      "Land Size: 200 sqm",
      "Bulding Size: 200 sqm",
    ],
    images: [
      { url: "/src/assets/villa2/bbq.jpeg" },
      { url: "/src/assets/villa2/dapur.jpeg" },
      { url: "/src/assets/villa2/dapur1.jpeg" },
      { url: "/src/assets/villa2/dapur2.jpeg" },
      { url: "/src/assets/villa2/diningroom.jpeg" },
      { url: "/src/assets/villa2/diningroom1.jpeg" },
      { url: "/src/assets/villa2/livingroom.jpeg" },
      { url: "/src/assets/villa2/livingroom1.jpeg" },
      { url: "/src/assets/villa2/livingroom2.jpeg" },
      { url: "/src/assets/villa2/livingTV.jpeg" },
      { url: "/src/assets/villa2/kamar.jpeg" },
      { url: "/src/assets/villa2/kamar1.jpeg" },
      { url: "/src/assets/villa2/kamar2.jpeg" },
      { url: "/src/assets/villa2/kamar3.jpeg" },
      { url: "/src/assets/villa2/kamar4.jpeg" },
      { url: "/src/assets/villa2/kamar5.jpeg" },
      { url: "/src/assets/villa2/kamar6.jpeg" },
      { url: "/src/assets/villa2/kamar7.jpeg" },
      { url: "/src/assets/villa2/toilet.jpeg" },
      { url: "/src/assets/villa2/toilet1.jpeg" },
      { url: "/src/assets/villa2/toilet2.jpeg" },
      { url: "/src/assets/villa2/pool.jpeg" },
      { url: "/src/assets/villa2/pool1.jpeg" },
      { url: "/src/assets/villa2/pool2.jpeg" },
      { url: "/src/assets/villa2/fromsecondfloor.jpeg" },
      { url: "/src/assets/villa2/viewfromoutside.jpeg" },
      { url: "/src/assets/villa2/viewfromoutside1.jpeg" },
      { url: "/src/assets/villa2/viewfromoutside3.jpeg" },
    ]
  },
  {
    id: 3,
    title: "Beach House Canggu",
    location: "Pererenan, Bali",
    price: "Rp 4.200.000.000",
    beds: 5,
    baths: 4,
    area: "400 m²",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800",
    type: "House",
    status: "For Sale",
    description: "masukan descripsi disni",
    features: [
      "Private Pool",
      "Garden",
      "Fully Furnished",
      "24/7 Security",
      "Close to Beach",
    ],
    images: [
      { url: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800", description: "Kamar Tidur Utama" },
      { url: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800", description: "Kamar Mandi" },
      { url: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800", description: "Kolam Renang" },
      { url: "https://images.unsplash.com/photo-1556909114-2c3b5c3e9e9e?w=800", description: "Dapur" },
      { url: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800", description: "Pantai Dekat" }
    ]
  },
];

export const testimonials = [
  {
    name: "Budi Santoso",
    role: "Property Owner",
    text: "Pelayanan yang sangat profesional dan membantu saya menemukan rumah impian dengan cepat.",
    rating: 5
  },
  {
    name: "Siti Nurhaliza",
    role: "Investor",
    text: "Tim yang sangat responsif dan memberikan rekomendasi properti terbaik untuk investasi.",
    rating: 5
  },
  {
    name: "Ahmad Wijaya",
    role: "First Time Buyer",
    text: "Proses pembelian sangat mudah dan transparan. Sangat direkomendasikan!",
    rating: 5
  }
];


export const services = [
  {
    icon: "Home",
    key: "buy_sell",
    title: "Jual Beli Properti",
    description: "Membantu Anda menjual atau membeli properti dengan proses yang mudah dan transparan.",
    image: "/src/assets/fotovilla.jpeg"
  },
  {
    icon: "Key",
    key: "rent",
    title: "Sewa Properti",
    description: "Layanan penyewaan properti untuk kebutuhan jangka pendek maupun jangka panjang.",
    image: "/src/assets/villa2/pool.jpeg"
  },
  {
    icon: "TrendingUp",
    key: "investment",
    title: "Investasi Properti",
    description: "Konsultasi investasi properti untuk memaksimalkan return investasi Anda.",
    image: "/src/assets/villa2/viewfromoutside3.jpeg"
  },
  {
    icon: "Settings",
    key: "management",
    title: "Manajemen Properti",
    description: "Pengelolaan properti profesional untuk pemilik yang sibuk.",
    image: "/src/assets/villa2/diningroom.jpeg"
  },
  {
    icon: "BarChart",
    key: "valuation",
    title: "Valuasi Properti",
    description: "Penilaian harga properti yang akurat berdasarkan kondisi pasar terkini.",
    image: "/src/assets/villa2/livingroom.jpeg"
  },
  {
    icon: "Shield",
    key: "legal",
    title: "Konsultasi Legal",
    description: "Bantuan legal untuk memastikan transaksi properti Anda aman dan sesuai hukum.",
    image: "/src/assets/villa2/fromsecondfloor.jpeg"
  }
];
