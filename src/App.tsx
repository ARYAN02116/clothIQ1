import { useState } from 'react';

const PhoneIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);

const MailIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

const CheckIcon = () => (
  <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

const ClockIcon = () => (
  <svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const TruckIcon = () => (
  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
  </svg>
);

const StarIcon = () => (
  <svg className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 24 24">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

const ScissorsIcon = () => (
  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 5.758a3 3 0 10-4.243 4.243 3 3 0 004.243-4.243zm0-5.758a3 3 0 10-4.243-4.243 3 3 0 004.243 4.243z" />
  </svg>
);

const HomeIcon = () => (
  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
  </svg>
);

const RulerIcon = () => (
  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
  </svg>
);

const SparklesIcon = () => (
  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
  </svg>
);

const MenuIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

const CloseIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const steps = [
  {
    id: 1,
    title: "Tailor Booked",
    description: "You've booked a tailor for your doorstep measurement.",
    icon: <HomeIcon />,
    status: "completed",
  },
  {
    id: 2,
    title: "Measurements Taken",
    description: "Tailor visited your home and collected measurements.",
    icon: <RulerIcon />,
    status: "in-progress",
  },
  {
    id: 3,
    title: "Fabric Selection & Stitching",
    description: "Garment is being stitched as per your fabric and design choice.",
    icon: <ScissorsIcon />,
    status: "pending",
  },
  {
    id: 4,
    title: "Quality Check",
    description: "Tailor/Team checks fit, stitching, and fabric quality.",
    icon: <SparklesIcon />,
    status: "pending",
  },
  {
    id: 5,
    title: "Delivery",
    description: "Your finished garment is on the way to your doorstep.",
    icon: <TruckIcon />,
    status: "pending",
  },
];

const mensSuits = [
  {
    id: 1,
    name: "Standard Two-Piece Suit",
    description: "Classic blazer + trousers combination for everyday elegance",
    price: 2499,
    originalPrice: null,
    image: "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=600&h=800&fit=crop&auto=format",
    features: ["Blazer + Trousers", "Doorstep Measurement", "Custom Stitching", "Home Delivery"],
  },
  {
    id: 2,
    name: "Premium Two-Piece Suit",
    description: "High-quality wool/silk blend fabric for distinguished style",
    price: 3499,
    originalPrice: null,
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&h=800&fit=crop&auto=format",
    features: ["Premium Fabric", "Doorstep Measurement", "Custom Stitching", "Home Delivery"],
  },
  {
    id: 3,
    name: "Three-Piece Suit",
    description: "Complete ensemble with blazer, waistcoat & trousers",
    price: 4499,
    originalPrice: 4999,
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&h=800&fit=crop&auto=format",
    features: ["Blazer + Waistcoat + Trousers", "Doorstep Measurement", "Premium Stitching", "Home Delivery"],
  },
  {
    id: 4,
    name: "Wedding/Party Suit",
    description: "Luxurious suits for your special occasions",
    price: 4999,
    originalPrice: null,
    image: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=600&h=800&fit=crop&auto=format",
    features: ["Luxury Fabric", "Designer Styling", "Perfect Fit", "Priority Delivery"],
  },
];

const womensSuits = [
  {
    id: 1,
    name: "Standard Pant Suit",
    description: "Professional pant-suit for office and formal wear",
    price: 1599,
    originalPrice: null,
    image: "https://images.unsplash.com/photo-1495385794356-15371f348c31?w=600&h=800&fit=crop&auto=format",
    features: ["Blazer + Trousers", "Doorstep Measurement", "Custom Stitching", "Home Delivery"],
  },
  {
    id: 2,
    name: "Elegant Skirt Suit",
    description: "Sophisticated skirt-suit set for a polished look",
    price: 2499,
    originalPrice: null,
    image: "https://images.unsplash.com/photo-1554568218-0f1715e72254?w=600&h=800&fit=crop&auto=format",
    features: ["Blazer + Skirt", "Doorstep Measurement", "Custom Stitching", "Home Delivery"],
  },
  {
    id: 3,
    name: "Premium Silk Suit",
    description: "Luxurious silk/georgette fabric for special events",
    price: 2999,
    originalPrice: null,
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&h=800&fit=crop&auto=format",
    features: ["Premium Silk Fabric", "Designer Finish", "Perfect Fit", "Home Delivery"],
  },
  {
    id: 4,
    name: "Designer Party Suit",
    description: "Stunning designer suits for parties and events",
    price: 3999,
    originalPrice: null,
    image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&h=800&fit=crop&auto=format",
    features: ["Designer Fabric", "Exclusive Styling", "Luxury Stitching", "Priority Delivery"],
  },
];

const packages = [
  {
    id: 1,
    name: "Men's Complete Package",
    items: "Two-piece Suit + Shirt + Tie",
    price: 4999,
    savings: 1000,
    popular: true,
  },
  {
    id: 2,
    name: "Women's Complete Package",
    items: "Pant/Skirt Suit + Blouse + Jacket",
    price: 3999,
    savings: 800,
    popular: false,
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'men' | 'women'>('men');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  const handleBookTailor = (productName: string) => {
    const message = `Hi ClothIQ! I'm interested in booking a tailor for: ${productName}. Please contact me to schedule a doorstep measurement.`;
    window.open(`https://wa.me/917033905252?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Top Bar */}
      <div className="bg-slate-900 text-white py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center md:justify-between items-center gap-2 text-sm">
          <div className="flex items-center gap-4">
            <a href="tel:7033905252" className="flex items-center gap-2 hover:text-amber-400 transition-colors">
              <PhoneIcon />
              <span>7033905252</span>
            </a>
            <a href="mailto:rajaryan021116@gmail.com" className="flex items-center gap-2 hover:text-amber-400 transition-colors">
              <MailIcon />
              <span>rajaryan021116@gmail.com</span>
            </a>
          </div>
          <div className="text-amber-400 font-medium">
            Free Doorstep Measurement on All Orders!
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center shadow-lg">
                <ScissorsIcon />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Cloth<span className="text-amber-500">IQ</span></h1>
                <p className="text-xs text-slate-500">Premium Custom Tailoring</p>
              </div>
            </div>

            <nav className="hidden md:flex items-center gap-8">
              <button onClick={() => scrollToSection('hero')} className="text-slate-700 hover:text-amber-600 font-medium transition-colors">Home</button>
              <button onClick={() => scrollToSection('suits')} className="text-slate-700 hover:text-amber-600 font-medium transition-colors">Suits</button>
              <button onClick={() => scrollToSection('packages')} className="text-slate-700 hover:text-amber-600 font-medium transition-colors">Packages</button>
              <button onClick={() => scrollToSection('how-it-works')} className="text-slate-700 hover:text-amber-600 font-medium transition-colors">How It Works</button>
              <button onClick={() => scrollToSection('contact')} className="text-slate-700 hover:text-amber-600 font-medium transition-colors">Contact</button>
            </nav>

            <button
              onClick={() => handleBookTailor("General Inquiry")}
              className="hidden md:flex items-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg hover:shadow-amber-200 transition-all transform hover:scale-105"
            >
              <PhoneIcon />
              Book Tailor Now
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-slate-700"
            >
              {mobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>

          {mobileMenuOpen && (
            <nav className="md:hidden mt-4 pb-4 border-t pt-4 flex flex-col gap-4">
              <button onClick={() => scrollToSection('hero')} className="text-left text-slate-700 hover:text-amber-600 font-medium">Home</button>
              <button onClick={() => scrollToSection('suits')} className="text-left text-slate-700 hover:text-amber-600 font-medium">Suits</button>
              <button onClick={() => scrollToSection('packages')} className="text-left text-slate-700 hover:text-amber-600 font-medium">Packages</button>
              <button onClick={() => scrollToSection('how-it-works')} className="text-left text-slate-700 hover:text-amber-600 font-medium">How It Works</button>
              <button onClick={() => scrollToSection('contact')} className="text-left text-slate-700 hover:text-amber-600 font-medium">Contact</button>
              <button
                onClick={() => handleBookTailor("General Inquiry")}
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 text-white px-6 py-3 rounded-full font-semibold"
              >
                <PhoneIcon />
                Book Tailor Now
              </button>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id="hero" className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-72 h-72 bg-amber-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-rose-500 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 relative">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-400 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <StarIcon />
              Premium Custom Suits
            </div>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Perfect Suits, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">Delivered to Your Door</span>
            </h2>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed">
              Experience premium custom tailoring for men and women. From doorstep measurement to final delivery, 
              we bring the perfect fit right to your home.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => scrollToSection('suits')}
                className="bg-gradient-to-r from-amber-500 to-amber-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-xl hover:shadow-amber-500/30 transition-all transform hover:scale-105"
              >
                Explore Suits
              </button>
              <button
                onClick={() => scrollToSection('how-it-works')}
                className="border-2 border-white/30 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/10 transition-all"
              >
                How It Works
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
            {[
              { value: "500+", label: "Happy Customers" },
              { value: "2499", label: "Starting Price" },
              { value: "7 Days", label: "Delivery Time" },
              { value: "100%", label: "Satisfaction" },
            ].map((stat, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center">
                <div className="text-2xl md:text-3xl font-bold text-amber-400">{stat.value}</div>
                <div className="text-slate-300 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* USP Banner */}
      <section className="bg-gradient-to-r from-amber-500 to-amber-600 py-6">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-12 text-white text-center">
            {[
              { icon: <HomeIcon />, text: "Doorstep Measurement" },
              { icon: <ScissorsIcon />, text: "Custom Stitching" },
              { icon: <TruckIcon />, text: "Home Delivery" },
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="w-10 h-10">{item.icon}</div>
                <span className="font-semibold text-lg">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Suits Section */}
      <section id="suits" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Premium Custom Suits</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Tailored to perfection with doorstep measurement, custom stitching, and home delivery.
            </p>
          </div>

          <div className="flex justify-center mb-12">
            <div className="bg-white rounded-full p-2 shadow-lg inline-flex">
              <button
                onClick={() => setActiveTab('men')}
                className={`px-8 py-3 rounded-full font-semibold transition-all ${
                  activeTab === 'men'
                    ? 'bg-gradient-to-r from-slate-800 to-slate-900 text-white shadow-md'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Men's Suits
              </button>
              <button
                onClick={() => setActiveTab('women')}
                className={`px-8 py-3 rounded-full font-semibold transition-all ${
                  activeTab === 'women'
                    ? 'bg-gradient-to-r from-rose-500 to-rose-600 text-white shadow-md'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Women's Suits
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {(activeTab === 'men' ? mensSuits : womensSuits).map((suit) => (
              <div
                key={suit.id}
                className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={suit.image}
                    alt={suit.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="text-white font-bold text-2xl">Rs. {suit.price.toLocaleString()}</div>
                    {suit.originalPrice && (
                      <div className="text-white/70 line-through text-sm">Rs. {suit.originalPrice.toLocaleString()}</div>
                    )}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{suit.name}</h3>
                  <p className="text-slate-600 text-sm mb-4">{suit.description}</p>
                  <ul className="space-y-2 mb-6">
                    {suit.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-2 text-sm text-slate-700">
                        <CheckIcon />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => handleBookTailor(suit.name)}
                    className={`w-full py-3 rounded-xl font-semibold transition-all ${
                      activeTab === 'men'
                        ? 'bg-gradient-to-r from-slate-800 to-slate-900 text-white hover:shadow-lg'
                        : 'bg-gradient-to-r from-rose-500 to-rose-600 text-white hover:shadow-lg'
                    }`}
                  >
                    Book Tailor for This Suit
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-white rounded-3xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Fabric Selection</h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {[
                { name: "Cotton", price: "Rs. 399/m" },
                { name: "Linen", price: "Rs. 599/m" },
                { name: "Wool Blend", price: "Rs. 999/m" },
                { name: "Silk Blend", price: "Rs. 1499/m" },
                { name: "Premium Wool", price: "Rs. 2499/m" },
              ].map((fabric, index) => (
                <div key={index} className="bg-slate-50 rounded-xl p-4 text-center">
                  <div className="font-semibold text-slate-900">{fabric.name}</div>
                  <div className="text-amber-600 font-bold">{fabric.price}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section id="packages" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Complete Outfit Packages</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Get more value with our complete outfit packages. Everything you need in one deal!
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {packages.map((pkg) => (
              <div
                key={pkg.id}
                className={`relative bg-white rounded-3xl p-8 shadow-xl border-2 ${
                  pkg.popular ? 'border-amber-500' : 'border-slate-200'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-amber-500 to-amber-600 text-white px-6 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </div>
                )}
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">{pkg.name}</h3>
                  <p className="text-slate-600 mb-6">{pkg.items}</p>
                  <div className="mb-6">
                    <span className="text-4xl font-bold text-slate-900">Rs. {pkg.price.toLocaleString()}</span>
                    <div className="text-emerald-600 font-semibold mt-1">Save Rs. {pkg.savings}</div>
                  </div>
                  <button
                    onClick={() => handleBookTailor(pkg.name)}
                    className={`w-full py-4 rounded-xl font-semibold text-lg transition-all ${
                      pkg.popular
                        ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white hover:shadow-lg hover:shadow-amber-200'
                        : 'bg-slate-900 text-white hover:bg-slate-800'
                    }`}
                  >
                    Book This Package
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              From booking to delivery, we make custom tailoring effortless.
            </p>
          </div>

          <div className="relative">
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-slate-700 -translate-y-1/2"></div>
            
            <div className="grid md:grid-cols-5 gap-8">
              {steps.map((step) => (
                <div key={step.id} className="relative">
                  <div className={`bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 text-center relative z-10 ${
                    step.status === 'completed' ? 'ring-2 ring-emerald-500' : 
                    step.status === 'in-progress' ? 'ring-2 ring-amber-500' : ''
                  }`}>
                    <div className={`absolute -top-3 -right-3 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                      step.status === 'completed' ? 'bg-emerald-500 text-white' :
                      step.status === 'in-progress' ? 'bg-amber-500 text-white' :
                      'bg-slate-700 text-slate-300'
                    }`}>
                      {step.id}
                    </div>
                    
                    <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center ${
                      step.status === 'completed' ? 'bg-emerald-500/20 text-emerald-400' :
                      step.status === 'in-progress' ? 'bg-amber-500/20 text-amber-400' :
                      'bg-slate-700 text-slate-400'
                    }`}>
                      {step.icon}
                    </div>
                    
                    <h3 className="font-bold text-lg mb-2">{step.title}</h3>
                    <p className="text-slate-400 text-sm mb-4">{step.description}</p>
                    
                    <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${
                      step.status === 'completed' ? 'bg-emerald-500/20 text-emerald-400' :
                      step.status === 'in-progress' ? 'bg-amber-500/20 text-amber-400' :
                      'bg-slate-700 text-slate-400'
                    }`}>
                      {step.status === 'completed' && <CheckIcon />}
                      {step.status === 'in-progress' && <ClockIcon />}
                      {step.status === 'pending' && <ClockIcon />}
                      <span className="capitalize">{step.status.replace('-', ' ')}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center mt-16">
            <button
              onClick={() => handleBookTailor("Start My Order")}
              className="bg-gradient-to-r from-amber-500 to-amber-600 text-white px-10 py-4 rounded-full font-semibold text-lg hover:shadow-xl hover:shadow-amber-500/30 transition-all transform hover:scale-105"
            >
              Start Your Order Today
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">What Our Customers Say</h2>
            <p className="text-xl text-slate-600">Trusted by hundreds of happy customers</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Rajesh Kumar",
                role: "Business Professional",
                text: "The quality of my three-piece suit was exceptional. The tailor was professional and the doorstep service made it so convenient!",
                rating: 5,
              },
              {
                name: "Priya Sharma",
                role: "Corporate Executive",
                text: "Finally found a service that understands women's formal wear. My pant suit fits like it was made by a top designer!",
                rating: 5,
              },
              {
                name: "Amit Patel",
                role: "Wedding Client",
                text: "Got my wedding suit from ClothIQ. The attention to detail and perfect fit made my special day even more memorable.",
                rating: 5,
              },
            ].map((testimonial, index) => (
              <div key={index} className="bg-slate-50 rounded-3xl p-8">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <StarIcon key={i} />
                  ))}
                </div>
                <p className="text-slate-700 mb-6 italic">"{testimonial.text}"</p>
                <div>
                  <div className="font-bold text-slate-900">{testimonial.name}</div>
                  <div className="text-slate-500 text-sm">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
              <div className="grid md:grid-cols-2">
                <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-10">
                  <h3 className="text-3xl font-bold mb-6">Get in Touch</h3>
                  <p className="text-slate-300 mb-8">
                    Ready to get your perfect custom suit? Contact us to book your doorstep measurement today!
                  </p>
                  
                  <div className="space-y-6">
                    <a href="tel:7033905252" className="flex items-center gap-4 text-white hover:text-amber-400 transition-colors">
                      <div className="w-12 h-12 bg-amber-500/20 rounded-xl flex items-center justify-center text-amber-400">
                        <PhoneIcon />
                      </div>
                      <div>
                        <div className="text-sm text-slate-400">Phone</div>
                        <div className="font-semibold">7033905252</div>
                      </div>
                    </a>
                    
                    <a href="mailto:rajaryan021116@gmail.com" className="flex items-center gap-4 text-white hover:text-amber-400 transition-colors">
                      <div className="w-12 h-12 bg-amber-500/20 rounded-xl flex items-center justify-center text-amber-400">
                        <MailIcon />
                      </div>
                      <div>
                        <div className="text-sm text-slate-400">Email</div>
                        <div className="font-semibold">rajaryan021116@gmail.com</div>
                      </div>
                    </a>
                  </div>

                  <div className="mt-10 pt-8 border-t border-slate-700">
                    <h4 className="font-semibold mb-4">Why Choose ClothIQ?</h4>
                    <ul className="space-y-3 text-slate-300">
                      <li className="flex items-center gap-2">
                        <CheckIcon />
                        Premium quality fabrics
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckIcon />
                        Expert tailors at your doorstep
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckIcon />
                        100% satisfaction guaranteed
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckIcon />
                        Free doorstep measurement
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="p-10 flex flex-col items-center justify-center text-center">
                  <div className="w-24 h-24 bg-gradient-to-br from-amber-500 to-amber-600 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-amber-200">
                    <ScissorsIcon />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">Book Your Tailor</h3>
                  <p className="text-slate-600 mb-8">
                    Click below to connect with us on WhatsApp and schedule your doorstep measurement.
                  </p>
                  <button
                    onClick={() => handleBookTailor("Book Measurement")}
                    className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-lg hover:shadow-green-200 transition-all flex items-center justify-center gap-3"
                  >
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                    Chat on WhatsApp
                  </button>
                  <p className="mt-4 text-sm text-slate-500">
                    Available 7 days a week
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center">
                  <ScissorsIcon />
                </div>
                <h3 className="text-2xl font-bold">Cloth<span className="text-amber-500">IQ</span></h3>
              </div>
              <p className="text-slate-400 mb-4 max-w-md">
                Premium custom tailoring with doorstep measurement, expert stitching, and home delivery. 
                Your perfect suit is just a booking away.
              </p>
              <div className="flex items-center gap-4 text-slate-400">
                <a href="tel:7033905252" className="hover:text-amber-400 transition-colors">7033905252</a>
                <span>•</span>
                <a href="mailto:rajaryan021116@gmail.com" className="hover:text-amber-400 transition-colors">rajaryan021116@gmail.com</a>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-slate-400">
                <li><button onClick={() => scrollToSection('suits')} className="hover:text-amber-400 transition-colors">Men's Suits</button></li>
                <li><button onClick={() => scrollToSection('suits')} className="hover:text-amber-400 transition-colors">Women's Suits</button></li>
                <li><button onClick={() => scrollToSection('packages')} className="hover:text-amber-400 transition-colors">Packages</button></li>
                <li><button onClick={() => scrollToSection('how-it-works')} className="hover:text-amber-400 transition-colors">How It Works</button></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Our Services</h4>
              <ul className="space-y-2 text-slate-400">
                <li>Doorstep Measurement</li>
                <li>Custom Stitching</li>
                <li>Premium Fabrics</li>
                <li>Home Delivery</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8 text-center text-slate-500">
            <p>2024 ClothIQ. All rights reserved. Premium Custom Tailoring.</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/917033905252"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-xl hover:bg-green-600 transition-all transform hover:scale-110 z-50"
      >
        <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>
    </div>
  );
}
