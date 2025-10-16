import { useState, useEffect } from "react";
import { MapPin } from "lucide-react";

interface Product {
  id: string;
  name: string;
  img: string;
  price: number;
}

interface LocationSuggestion {
  place_id: string;
  description: string;
}

const products: Product[] = [
  {
    id: "prod1",
    name: "Chocolate Bite",
    img: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=400&q=80",
    price: 299,
  },
  {
    id: "prod2",
    name: "Cookie Delight",
    img: "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=400&q=80",
    price: 199,
  },
  {
    id: "prod3",
    name: "Candy Treat",
    img: "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=400&q=80",
    price: 149,
  },
];

export default function ShopSection() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [address, setAddress] = useState("");
  const [suggestions, setSuggestions] = useState<LocationSuggestion[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [locationLoading, setLocationLoading] = useState(false);

  useEffect(() => {
    if (address.length >= 3) {
      const timer = setTimeout(() => {
        fetchLocationSuggestions(address);
      }, 100);
      return () => clearTimeout(timer);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [address]);

  const fetchLocationSuggestions = async (query: string) => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
          query
        )}&countrycodes=in&limit=5&addressdetails=1`
      );
      const data = await response.json();
      const formatted = data.map((item: any) => ({
        place_id: item.place_id,
        description: item.display_name,
      }));
      setSuggestions(formatted);
      setShowSuggestions(formatted.length > 0);
    } catch (error) {
      console.error("Error fetching locations:", error);
      setSuggestions([]);
    }
  };

  const handleGetLocation = () => {
    setLocationLoading(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          try {
            const response = await fetch(
              `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&addressdetails=1`
            );
            const data = await response.json();
            if (data && data.display_name) {
              setAddress(data.display_name);
            } else {
              setAddress(
                `Location: ${latitude.toFixed(4)}, ${longitude.toFixed(4)}`
              );
            }
          } catch (error) {
            console.error("Error reverse geocoding:", error);
            setAddress(
              `Location: ${latitude.toFixed(4)}, ${longitude.toFixed(4)}`
            );
          }

          setLocationLoading(false);
          setShowSuggestions(false);
        },
        () => {
          alert("Unable to retrieve location. Please enable location access.");
          setLocationLoading(false);
        }
      );
    } else {
      alert("Geolocation is not supported by your browser");
      setLocationLoading(false);
    }
  };

  const selectSuggestion = (suggestion: LocationSuggestion) => {
    setAddress(suggestion.description);
    setShowSuggestions(false);
    setSuggestions([]);
  };

  return (
    <section className="min-h-screen bg-black py-16 px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h2 className="text-5xl sm:text-6xl font-bold text-[#D0C66F] mb-4 tracking-tight">
          Shop Now
        </h2>
        <p className="text-white text-lg">Complete your order in seconds</p>
      </div>

      <div className="grid gap-8">
        {/* Product Dropdown */}
        <div className="relative">
          <label className="text-[#88EC80] mb-3 block text-sm font-semibold uppercase tracking-wider">
            Select Product
          </label>
          <button
            type="button"
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="w-full p-4 bg-gray-800/50 border border-[#D0C66F]/30 text-white rounded-xl flex justify-between items-center focus:outline-none focus:border-[#88EC80] transition-all hover:border-[#88EC80]/50">
            {selectedProduct ? (
              <span className="flex items-center gap-3">
                <img
                  src={selectedProduct.img}
                  alt={selectedProduct.name}
                  className="w-10 h-10 rounded-lg object-cover"
                />
                <span className="text-lg">{selectedProduct.name}</span>
              </span>
            ) : (
              <span className="text-white/50">Choose your product</span>
            )}
            <span className="text-[#D0C66F] text-xl">
              {dropdownOpen ? "▴" : "▾"}
            </span>
          </button>

          {dropdownOpen && (
            <ul className="absolute z-10 w-full bg-gray-900 border border-[#88EC80]/30 rounded-xl mt-2 max-h-64 overflow-y-auto shadow-xl">
              {products.map((product) => (
                <li
                  key={product.id}
                  onClick={() => {
                    setSelectedProduct(product);
                    setDropdownOpen(false);
                  }}
                  className="flex items-center gap-3 p-4 cursor-pointer hover:bg-[#88EC80]/10 transition-colors border-b border-gray-800 last:border-0 text-white">
                  <img
                    src={product.img}
                    alt={product.name}
                    className="w-12 h-12 rounded-lg object-cover"
                  />
                  <span className="text-lg">{product.name}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* User Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {["Full Name", "Email", "Phone Number", "Quantity"].map(
            (label, idx) => (
              <div key={idx}>
                <label className="text-[#88EC80] mb-2 block text-sm font-semibold uppercase tracking-wider">
                  {label}
                </label>
                <input
                  type={
                    label === "Email"
                      ? "email"
                      : label === "Phone Number"
                      ? "tel"
                      : label === "Quantity"
                      ? "number"
                      : "text"
                  }
                  placeholder={
                    label === "Full Name"
                      ? "Enter your name"
                      : label === "Email"
                      ? "your@email.com"
                      : label === "Phone Number"
                      ? "+91 XXXXX XXXXX"
                      : "1"
                  }
                  min={label === "Quantity" ? 1 : undefined}
                  defaultValue={label === "Quantity" ? "1" : undefined}
                  className="w-full p-4 rounded-xl bg-gray-800/50 border border-[#D0C66F]/30 text-white placeholder-white focus:outline-none focus:border-[#88EC80] transition-all"
                />
              </div>
            )
          )}
        </div>

        {/* Address */}
        <div>
          <label className="text-[#88EC80] mb-2 block text-sm font-semibold uppercase tracking-wider">
            Delivery Address
          </label>
          <div className="relative">
            <input
              type="text"
              placeholder="Start typing your address..."
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full p-4 pr-14 rounded-xl bg-gray-800/50 border border-[#D0C66F]/30 text-white placeholder-white focus:outline-none focus:border-[#88EC80] transition-all"
            />
            <button
              type="button"
              onClick={handleGetLocation}
              disabled={locationLoading}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-[#88EC80] hover:bg-[#88EC80]/80 rounded-lg transition-all disabled:opacity-50"
              title="Use current location">
              <MapPin
                className={`w-5 h-5 text-black ${
                  locationLoading ? "animate-pulse" : ""
                }`}
              />
            </button>

            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute z-20 w-full bg-gray-900 border border-[#88EC80]/30 rounded-xl mt-2 shadow-xl max-h-64 overflow-y-auto">
                {suggestions.map((suggestion) => (
                  <div
                    key={suggestion.place_id}
                    onClick={() => selectSuggestion(suggestion)}
                    className="p-3 hover:bg-[#88EC80]/10 cursor-pointer border-b border-gray-800 last:border-0 text-white text-sm transition-colors">
                    {suggestion.description}
                  </div>
                ))}
              </div>
            )}
          </div>
          <p className="text-white/40 text-sm mt-2">
            Click the location icon to use your current location, or type to
            search
          </p>
        </div>

        {/* Submit */}
        <button className="w-full bg-gradient-to-r from-[#D0C66F] to-[#88EC80] text-black font-bold px-8 py-5 rounded-xl hover:shadow-lg hover:shadow-[#88EC80]/20 transition-all text-lg uppercase tracking-wider transform hover:scale-[1.02]">
          Place Order Now
        </button>
      </div>
    </section>
  );
}
