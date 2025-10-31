import { useState, useRef, useEffect } from "react";
import { ChevronDown, Play, Box, ClipboardList, CheckCircle, Globe, Ship, Plane, Truck, FileText, Shield, Clock, TrendingUp, Award, ArrowRight, Menu, X, MapPin, Container, Anchor, PackageOpen, Users, Package as PackageIcon, ShoppingCart, Boxes, CheckCircle2, Package, ThumbsUp, Handshake, Star, Briefcase, ShieldCheck } from "lucide-react";
import heroImage from "@/assets/hero-shipping.png";
import video from "../assets/header.mp4";
import oceanFreightImg from "@/assets/ocean-freight.jpg";
import airFreightImg from "@/assets/air-freight.jpg";
import groundTransportImg from "@/assets/ground-transport.jpg";
import customsComplianceImg from "@/assets/customs-compliance.jpg";
import galleryContainersImg from "@/assets/gallery-containers.jpg";
import galleryPortImg from "@/assets/gallery-port.jpg";
import galleryAircraftImg from "@/assets/gallery-aircraft.jpg";
import galleryWarehouseImg from "@/assets/gallery-warehouse.jpg";
import globalReachImg from "@/assets/global-reach.jpg";
import trackingDashboardImg from "@/assets/tracking-dashboard.jpg";
import costOptimizationImg from "@/assets/cost-optimization.jpg";
import riskManagementImg from "@/assets/risk-management.jpg";
import portActivityCardImg from "@/assets/port-activity-card.jpg";
import airServiceCardImg from "@/assets/air-service-card.jpg";
import valueNetworkImg from "@/assets/value-network.jpg";
import valueTrackingImg from "@/assets/value-tracking.jpg";
import valueCostImg from "@/assets/value-cost.jpg";
import valueSecurityImg from "../assets/value-security.jpg";
import BuyerInquiryForm from "@/components/BuyerInquiryForm";
import ManufacturerInquiryForm from "@/components/ManufacturerInquiryForm";
import StatsCounter from "../components/StatsCounter"
import { useNavigate } from "react-router-dom";
import { SectorCard } from "../components/SectorCard";
import medicalDevicesImg from "@/assets/medical-devices.jpg";
import agricultureImg from "@/assets/agriculture.jpg";
import itHardwareImg from "@/assets/it-hardware.jpg";
import packagedFoodImg from "@/assets/packaged-food.jpg";
import { Button } from "../components/ui/button";
import VideoSection from "../components/VideoSection";
import { motion } from "framer-motion";

const Home = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [activeProcessTab, setActiveProcessTab] = useState<'manufacturers' | 'buyers'>('manufacturers');
  const [isMounted, setIsMounted] = useState(false);
  const [showBuyerForm, setShowBuyerForm] = useState<boolean>(false);
  const [showManufacturerForm, setShowManufacturerForm] = useState<boolean>(false);
  const navigate = useNavigate();

  // Fix for hydration issues
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const services2 = [
    {
      icon: <Globe className="w-10 h-10 text-blue-600" />,
      title: "Export Facilitation",
      description: "Guide your products to global markets with expert matching and compliance.",
    },
    {
      icon: <Box className="w-10 h-10 text-blue-600" />,
      title: "Import Facilitation",
      description: "Streamline sourcing from India with vetted suppliers and end-to-end support.",
    },
    {
      icon: <ClipboardList className="w-10 h-10 text-blue-600" />,
      title: "Product Sourcing",
      description: "Curate high-quality matches across Medical, Agriculture, IT Hardware, and Packaged Food.",
    },
    {
      icon: <FileText className="w-10 h-10 text-blue-600" />,
      title: "Documentation & Customs",
      description: "10+ years handling paperwork, tariffs, and regulations for hassle-free trade.",
    },
  ];

  const stats = [
    { value: 10, suffix: "+", label: "Global Businesses", icon: Globe, color: "from-blue-600 to-cyan-500" },
    { value: 2, suffix: "+", label: "Continents", icon: TrendingUp, color: "from-cyan-500 to-teal-500" },
    { value: 50, suffix: "+", label: "Shipments Completed", icon: Package, color: "from-teal-500 to-emerald-500" },
    { value: 99, suffix: "%", label: "Satisfaction Rate", icon: ThumbsUp, color: "from-emerald-500 to-green-600" },
  ];

  const services = [
    {
      icon: <Ship className="w-8 h-8" />,
      title: "Ocean Freight",
      description: "Cost-effective sea freight with full container and LCL options. Real-time tracking from port to port.",
      features: ["FCL & LCL Shipping", "Port-to-Port Service", "Customs Clearance"],
      color: "from-blue-500 to-cyan-500",
      image: oceanFreightImg
    },
    {
      icon: <Plane className="w-8 h-8" />,
      title: "Air Freight",
      description: "Fast, secure international air cargo for time-sensitive shipments. Express and standard options available.",
      features: ["Express Delivery", "Temperature Control", "Dangerous Goods"],
      color: "from-purple-500 to-pink-500",
      image: airFreightImg
    },
    {
      icon: <Truck className="w-8 h-8" />,
      title: "Ground Transport",
      description: "Reliable inland transport with full tracking. First-mile, last-mile, and cross-border trucking.",
      features: ["Door-to-Door", "Cross-Border", "Real-Time GPS"],
      color: "from-orange-500 to-red-500",
      image: groundTransportImg
    },
    {
      icon: <FileText className="w-8 h-8" />,
      title: "Customs & Compliance",
      description: "Expert customs brokerage and documentation. Navigate complex regulations with confidence.",
      features: ["Import/Export Docs", "Duty Optimization", "Trade Compliance"],
      color: "from-green-500 to-emerald-500",
      image: customsComplianceImg
    }
  ];

  const platformFeatures = [
    {
      icon: <Globe className="w-12 h-12" />,
      title: "Global Reach, Local Expertise",
      description: "Connected to major trade corridors across India, Middle East, Europe, and Southeast Asia with on-ground support.",
      image: globalReachImg
    },
    {
      icon: <Clock className="w-12 h-12" />,
      title: "Real-Time Visibility",
      description: "Track every shipment from factory floor to customer door with live updates and predictive ETAs.",
      image: trackingDashboardImg
    },
    {
      icon: <TrendingUp className="w-12 h-12" />,
      title: "Cost Optimization",
      description: "Smart routing algorithms and consolidated shipping reduce costs by up to 30% without compromising speed.",
      image: costOptimizationImg
    },
    {
      icon: <Shield className="w-12 h-12" />,
      title: "Risk Management",
      description: "Comprehensive cargo insurance, compliance monitoring, and proactive issue resolution to protect your shipments.",
      image: riskManagementImg
    }
  ];

  const tradeSteps = [
    { Icon: Globe, title: "Indian Manufacturers" },
    { Icon: ClipboardList, title: "Product Registration" },
    { Icon: ShieldCheck, title: "Quality Check" },
    { Icon: Package, title: "Packaging" },
    { Icon: Ship, title: "Logistics" },
    { Icon: Globe, title: "International Buyers" },
    { Icon: Briefcase, title: "Market Entry" },
    { Icon: Handshake, title: "Partnership" },
    { Icon: TrendingUp, title: "Growth" },
    { Icon: Star, title: "Success" },
  ];

  const allSteps = [...tradeSteps, ...tradeSteps];

  const sectors = [
    {
      image: medicalDevicesImg,
      title: "Medical Devices",
      description: "Compliant sourcing for global healthcare needs.",
      badgeText: "ISO Certified Suppliers",
      badgeVariant: "default" as const,
    },
    {
      image: agricultureImg,
      title: "Agriculture",
      description: "Sustainable Indian farm-to-table solutions.",
      badgeText: "Fresh & Organic",
      badgeVariant: "success" as const,
    },
    {
      image: itHardwareImg,
      title: "IT Hardware",
      description: "Reliable supply chains for cutting-edge devices.",
      badgeText: "Tech Excellence",
      badgeVariant: "info" as const,
    },
    {
      image: packagedFoodImg,
      title: "Packaged Food",
      description: "Quality-assured exports meeting international standards.",
      badgeText: "FSSAI Certified",
      badgeVariant: "accent" as const,
    },
  ];

  const testimonials = [
    {
      name: "Rajesh Sharma",
      company: "Agri Export Corp",
      text: "T-ImoExo transformed our export operations. Their end-to-end solution helped us scale from regional to international markets in just 6 months.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80"
    },
    {
      name: "Sarah Al-Mahmoud",
      company: "Gulf Trading LLC",
      text: "The visibility and control we get through T-ImoExo is unmatched. We always know where our shipments are and when they'll arrive.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80"
    },
    {
      name: "Michael Chen",
      company: "Pacific Manufacturing",
      text: "Outstanding customs support. They navigated complex regulations seamlessly, saving us time and reducing our compliance risks significantly.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80"
    }
  ];

  const manufacturersProcess = [
    {
      number: "1",
      icon: <PackageOpen className="w-8 h-8" />,
      title: "Share Product Details",
      description: "Tell us about your products, capacity, and export goals."
    },
    {
      number: "2",
      icon: <Users className="w-8 h-8" />,
      title: "We Match with Buyers",
      description: "Our network connects you with verified international buyers."
    },
    {
      number: "3",
      icon: <FileText className="w-8 h-8" />,
      title: "Handle Docs & Logistics",
      description: "We manage all paperwork, customs, and shipping arrangements."
    },
    {
      number: "4",
      icon: <CheckCircle2 className="w-8 h-8" />,
      title: "Close the Deal & Follow Up",
      description: "Complete the transaction with ongoing support and follow-up."
    }
  ];

  const buyersProcess = [
    {
      number: "1",
      icon: <ShoppingCart className="w-8 h-8" />,
      title: "Define Sourcing Needs",
      description: "Share your product requirements, quantities, and quality standards."
    },
    {
      number: "2",
      icon: <Boxes className="w-8 h-8" />,
      title: "We Curate Indian Suppliers",
      description: "Access our vetted network of reliable Indian manufacturers."
    },
    {
      number: "3",
      icon: <Ship className="w-8 h-8" />,
      title: "Ensure Compliance & Shipping",
      description: "We handle all compliance, quality checks, and logistics."
    },
    {
      number: "4",
      icon: <CheckCircle2 className="w-8 h-8" />,
      title: "Secure Delivery & Support",
      description: "Track your shipment and receive ongoing support."
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Don't render until component is mounted to prevent hydration issues
  if (!isMounted) {
    return (
      <div className="min-h-screen  bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-16 bg-white text-gray-900 overflow-hidden">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-4 py-20 relative overflow-hidden">
        {/* Background Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        >
          <source src={video} type="video/mp4" />
        </video>

        {/* Overlay */}
        <div className="absolute inset-0 bg-white/30" />

        {/* Hero Content */}
        <div className="max-w-7xl w-full relative z-10">
           <div className="text-center mb-12 animate-fade-in-down">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4 bg-linear-to-r from-[hsl(var(--brand-blue))] to-[hsl(var(--brand-green))] bg-clip-text text-transparent">
            Global Trade Made Simple
          </h1>
          <p className="text-xl md:text-2xl text-[hsl(var(--brand-blue))] mb-3 font-semibold">
            Connecting Indian Manufacturers with the World
          </p>
          <p className="text-lg md:text-xl text-[hsl(var(--brand-green))] mb-10">
            Your End-to-End International Trading Partner
          </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Button
                size="lg"
                onClick={() => setShowBuyerForm(true)}
                   className="text-lg px-8 py-6 bg-gradient-to-r from-[hsl(var(--brand-blue))] to-[hsl(var(--brand-green))] hover:opacity-90 transition-opacity">
                Start Trading
                <ArrowRight className="ml-2" size={20} />
              </Button>

              <Button
                size="lg"
                variant="outline"
                onClick={() => setShowManufacturerForm(true)}
        className="text-lg px-8 py-6 border-2 border-[hsl(var(--brand-blue))] text-[hsl(var(--brand-blue))] hover:bg-[hsl(var(--brand-blue))]/10"
            >
                Learn More
              </Button>
            </div>
          </div>

          {/* Trade Journey Visualization */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl animate-fade-in">
          <h3 className="text-center text-2xl font-bold text-[hsl(var(--brand-blue))] mb-6">Your Trade Journey</h3>

            <div className="overflow-hidden relative">
              <div className="flex gap-6 animate-scroll">
                {allSteps.map((step, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-8 flex-shrink-0"
                  >
                    <div className="min-w-[180px] flex flex-col items-center justify-center p-6 text-center hover:scale-105 transition-all duration-300 cursor-pointer">
                      <step.Icon
                        size={48}
                         className="text-[hsl(var(--brand-blue))] mb-4 drop-shadow-lg"
                        strokeWidth={2}
                      />
                      <div className="text-sm font-semibold text-[hsl(var(--brand-blue))] leading-tight">
                          {step.title}
                      </div>
                    </div>
                    {index < allSteps.length - 1 && (
                <div className="text-[hsl(var(--brand-green))] text-3xl flex-shrink-0 opacity-60 font-bold">→</div>
    
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Phase Tags */}
            <div className="flex flex-wrap justify-center gap-4 mt-10">
              {[
                "📤 Export Process",
                "📥 Import Solutions",
                "🌐 Global Network",
              ].map((text, idx) => (
                <div
                  key={idx}
                  className="px-6 py-3 bg-blue-50 rounded-full text-blue-600 text-sm font-medium border border-blue-200 hover:bg-blue-100 transition-colors"
                >
                  {text}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Buyer Inquiry Modal */}
        {showBuyerForm && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white shadow-2xl w-full max-w-2xl relative max-h-[85vh] mt-[30px] overflow-y-auto">
              <button
                onClick={() => setShowBuyerForm(false)}
                className="sticky top-4 right-4 float-right text-gray-400 hover:text-gray-600 z-10 bg-white rounded-full p-1.5 hover:bg-gray-100 transition-colors shadow-md"
              >
                <X className="w-5 h-5" />
              </button>
              <BuyerInquiryForm />
            </div>
          </div>
        )}

        {/* Manufacturer Inquiry Modal */}
        {showManufacturerForm && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white shadow-2xl w-full max-w-2xl relative max-h-[85vh] mt-[30px] overflow-y-auto">
              <button
                onClick={() => setShowManufacturerForm(false)}
                className="sticky top-4 right-4 float-right text-gray-400 hover:text-gray-600 z-10 bg-white rounded-full p-1.5 hover:bg-gray-100 transition-colors shadow-md"
              >
                <X className="w-5 h-5" />
              </button>
              <ManufacturerInquiryForm />
            </div>
          </div>
        )}
      </section>

      <VideoSection />

      <main className="bg-gray-50">
        <section className="container mx-auto px-4 sm:px-6 py-16 md:py-24">
          <header className="mb-12 md:mb-16 text-center">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-slate-900 px-4">
              Expertise Across <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">Key Sectors</span>
            </h2>
            <p className="text-base sm:text-lg text-gray-600 md:text-xl max-w-3xl mx-auto px-4">
              Specialized solutions tailored to your industry
            </p>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 justify-items-center max-w-7xl mx-auto">
            {sectors.map((sector, index) => (
              <SectorCard key={index} {...sector} />
            ))}
          </div>
        </section>
      </main>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900">
            Our Core <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-gray-600 mb-12 text-lg">
            From Sourcing to Seamless Delivery
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services2.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 text-left transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-xl hover:border-blue-200 hover:bg-gradient-to-b hover:from-blue-50 hover:to-white"
              >
                <div className="flex items-center justify-center w-14 h-14 bg-blue-50 rounded-xl mb-5">
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-gray-900">
              Complete <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">Freight Solutions</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              One platform for all your shipping needs. Ocean, air, and ground freight with full visibility.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-gray-200 group hover:-translate-y-2"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-600"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3 text-gray-900">{service.title}</h3>
                  <p className="text-gray-600 mb-4 text-sm">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, j) => (
                      <li key={j} className="flex items-center space-x-2 text-sm text-gray-600">
                        <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Simple Process Section */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-gray-900">
              Simple <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">Process</span>
            </h2>
            <p className="text-xl text-gray-600">Tailored for Your Role</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 max-w-3xl mx-auto mb-12">
            <button
              onClick={() => setActiveProcessTab('manufacturers')}
              className={`flex-1 py-4 px-8 rounded-xl font-semibold text-lg transition-all ${
                activeProcessTab === 'manufacturers'
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              For Manufacturers
            </button>
            <button
              onClick={() => setActiveProcessTab('buyers')}
              className={`flex-1 py-4 px-8 rounded-xl font-semibold text-lg transition-all ${
                activeProcessTab === 'buyers'
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              For Buyers
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {(activeProcessTab === 'manufacturers' ? manufacturersProcess : buyersProcess).map((step, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all border border-gray-200 hover:-translate-y-1"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-white font-bold shadow-md">
                    {step.number}
                  </div>
                </div>

                <div className="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 mb-4">
                  {step.icon}
                </div>

                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Features */}
      <section className="py-24 bg-gradient-to-br from-blue-50 via-white to-cyan-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-200 to-cyan-200 rounded-full blur-3xl opacity-50" />

        <div className="container mx-auto px-6 relative">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-gray-900">
              Why Choose <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">T-ImoExo</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Modern logistics technology meets decades of trade expertise
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {platformFeatures.map((feature, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-gray-200 hover:-translate-y-1"
              >
                <div className="grid md:grid-cols-2 gap-0">
                  <div className="relative h-64 md:h-auto overflow-hidden">
                    <img
                      src={feature.image}
                      alt={feature.title}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-600"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-transparent" />
                  </div>

                  <div className="p-8 flex flex-col justify-center">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-white shadow-lg mb-4">
                      {feature.icon}
                    </div>
                    <h3 className="text-2xl font-bold mb-3 text-gray-900">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24 overflow-hidden bg-white">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#0891b2_1px,transparent_1px),linear-gradient(to_bottom,#0891b2_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        </div>

        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-400/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />

        <div className="relative container mx-auto px-6 text-center">
          <div className="mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-4 text-slate-900">
              Powered by <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">Reliability</span>
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              Trusted for a Decade of Global Trade
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="group relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100" />

                  <div className="relative p-8 bg-white backdrop-blur-xl rounded-2xl border border-slate-200 shadow-lg transition-all duration-500 group-hover:border-cyan-400/50 group-hover:shadow-cyan-500/20">
                    <div className="mb-6 inline-flex p-4 rounded-xl bg-gradient-to-br from-cyan-50 to-blue-50 border border-cyan-200">
                      <Icon className="w-8 h-8 text-cyan-600" />
                    </div>

                    <div className={`text-5xl md:text-6xl font-extrabold mb-3 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                      <StatsCounter end={stat.value} suffix={stat.suffix} />
                    </div>

                    <p className="text-slate-700 font-medium text-lg tracking-wide">
                      {stat.label}
                    </p>

                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-slate-50 to-transparent" />
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-gray-900">
              Trusted by <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">Global Businesses</span>
            </h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-12 border border-gray-200">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <img
                  src={testimonials[currentTestimonial].image}
                  alt={testimonials[currentTestimonial].name}
                  className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg"
                />
                <div className="flex-1 text-center md:text-left">
                  <div className="flex justify-center md:justify-start mb-4">
                    {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                      <Award key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                    ))}
                  </div>
                  <p className="text-xl text-gray-700 mb-6 italic">
                    "{testimonials[currentTestimonial].text}"
                  </p>
                  <div className="font-semibold text-gray-900">{testimonials[currentTestimonial].name}</div>
                  <div className="text-sm text-gray-600">{testimonials[currentTestimonial].company}</div>
                </div>
              </div>
            </div>

            <div className="flex justify-center space-x-2 mt-8">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentTestimonial(i)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    i === currentTestimonial ? 'bg-blue-600 w-8' : 'bg-gray-400'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
   <section className="py-24 bg-white relative overflow-hidden">
 {/* Black Plus Pattern Background */}
 <div
    className="absolute inset-0"
    style={{
      backgroundColor: "#rgb(176,176,176)",
      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Cpath d='M22 20h-2v-2h-2v2h-2v2h2v2h2v-2h2z'/%3E%3C/g%3E%3C/svg%3E")`,
      backgroundRepeat: "repeat",
      backgroundSize: "40px 40px",
    }}
  />
 
  <div className="container mx-auto px-6 relative ">
    {/* Your existing content remains the same */}
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="text-center max-w-3xl mx-auto"
    >
      <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-gray-900">
        Ready to Connect Globally?
      </h2>
      <p className="text-xl mb-10 text-gray-600">
        Let's Start Your Trade Journey Today
      </p>
 
      <div className="flex flex-col sm:flex-row gap-4 justify-center mb-5">
        {/* Buyer Inquiry */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowBuyerForm(true)}
          className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-lg font-semibold flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transition-all"
        >
          <ClipboardList className="w-5 h-5" />
          <span>Buyer Inquiry</span>
        </motion.button>
 
        {/* Manufacturer Inquiry */}
        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.7 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowManufacturerForm(true)}
          className="px-6 py-3 bg-white border-2 border-blue-600 text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-all flex items-center justify-center space-x-2 shadow-md hover:shadow-lg"
        >
          <ArrowRight className="w-5 h-5" />
          <span>Manufacturer Inquiry</span>
        </motion.button>
      </div>
    </motion.div>
  </div>
</section>
    </div>
  );
};

export default Home;




// import { motion,AnimatePresence, useScroll, useTransform } from "framer-motion";
// import { useState, useRef, useEffect } from "react";
// import { ChevronDown, Play, Box, ClipboardList , CheckCircle, Globe, Ship, Plane, Truck, FileText, Shield, Clock, TrendingUp, Award, ArrowRight, Menu, X, MapPin, Container, Anchor, PackageOpen, Users, Package as PackageIcon, ShoppingCart, Boxes, CheckCircle2, Package, ThumbsUp, Handshake, Star, Briefcase, ShieldCheck } from "lucide-react";
// import heroImage from "@/assets/hero-shipping.png";
// import video from "../assets/header.mp4";
// import oceanFreightImg from "@/assets/ocean-freight.jpg";
// import airFreightImg from "@/assets/air-freight.jpg";
// import groundTransportImg from "@/assets/ground-transport.jpg";
// import customsComplianceImg from "@/assets/customs-compliance.jpg";
// import galleryContainersImg from "@/assets/gallery-containers.jpg";
// import galleryPortImg from "@/assets/gallery-port.jpg";
// import galleryAircraftImg from "@/assets/gallery-aircraft.jpg";
// import galleryWarehouseImg from "@/assets/gallery-warehouse.jpg";
// import globalReachImg from "@/assets/global-reach.jpg";
// import trackingDashboardImg from "@/assets/tracking-dashboard.jpg";
// import costOptimizationImg from "@/assets/cost-optimization.jpg";
// import riskManagementImg from "@/assets/risk-management.jpg";
// import portActivityCardImg from "@/assets/port-activity-card.jpg";
// import airServiceCardImg from "@/assets/air-service-card.jpg";
// import valueNetworkImg from "@/assets/value-network.jpg";
// import valueTrackingImg from "@/assets/value-tracking.jpg";
// import valueCostImg from "@/assets/value-cost.jpg";
// import valueSecurityImg from "../assets/value-security.jpg";
// import BuyerInquiryForm from "@/components/BuyerInquiryForm";
// import ManufacturerInquiryForm from "@/components/ManufacturerInquiryForm";
// import StatsCounter from "../components/StatsCounter"
// import { useNavigate } from "react-router-dom";
// import { SectorCard } from "../components/SectorCard";
// import medicalDevicesImg from "@/assets/medical-devices.jpg";
// import agricultureImg from "@/assets/agriculture.jpg";
// import itHardwareImg from "@/assets/it-hardware.jpg";
// import packagedFoodImg from "@/assets/packaged-food.jpg";
// import { Button } from "../components/ui/button";
//  import VideoSection from "../components/VideoSection";
// const Home = () => {
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [currentTestimonial, setCurrentTestimonial] = useState(0);
//   const [activeProcessTab, setActiveProcessTab] = useState<'manufacturers' | 'buyers'>('manufacturers');
//   const heroRef = useRef(null);
 
//   const { scrollYProgress } = useScroll({
//     target: heroRef,
//     offset: ["start start", "end start"],
//   });
//   const [showBuyerForm, setShowBuyerForm] = useState<boolean>(false);
//   const [showManufacturerForm, setShowManufacturerForm] = useState<boolean>(false);
// const navigate = useNavigate();
 
//   const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
 
//   const navItems = ["Home", "Services", "Industries", "About", "Resources", "Contact"];
//  const services2 = [
//     {
//       icon: <Globe className="w-10 h-10 text-blue-600" />,
//       title: "Export Facilitation",
//       description:
//         "Guide your products to global markets with expert matching and compliance.",
//     },
//     {
//       icon: <Box className="w-10 h-10 text-blue-600" />,
//       title: "Import Facilitation",
//       description:
//         "Streamline sourcing from India with vetted suppliers and end-to-end support.",
//     },
//     {
//       icon: <ClipboardList className="w-10 h-10 text-blue-600" />,
//       title: "Product Sourcing",
//       description:
//         "Curate high-quality matches across Medical, Agriculture, IT Hardware, and Packaged Food.",
//     },
//     {
//       icon: <FileText className="w-10 h-10 text-blue-600" />,
//       title: "Documentation & Customs",
//       description:
//         "10+ years handling paperwork, tariffs, and regulations for hassle-free trade.",
//     },
//   ];
 
// const stats = [
//   { value: 10, suffix: "+", label: "Global Businesses", icon: Globe, color: "from-blue-600 to-cyan-500" },
//   { value: 2, suffix: "+", label: "Continents", icon: TrendingUp, color: "from-cyan-500 to-teal-500" },
//   { value: 50, suffix: "+", label: "Shipments Completed", icon: Package, color: "from-teal-500 to-emerald-500" },
//   { value: 99, suffix: "%", label: "Satisfaction Rate", icon: ThumbsUp, color: "from-emerald-500 to-green-600" },
// ];
//   const services = [
//     {
//       icon: <Ship className="w-8 h-8" />,
//       title: "Ocean Freight",
//       description: "Cost-effective sea freight with full container and LCL options. Real-time tracking from port to port.",
//       features: ["FCL & LCL Shipping", "Port-to-Port Service", "Customs Clearance"],
//       color: "from-blue-500 to-cyan-500",
//       image: oceanFreightImg
//     },
//     {
//       icon: <Plane className="w-8 h-8" />,
//       title: "Air Freight",
//       description: "Fast, secure international air cargo for time-sensitive shipments. Express and standard options available.",
//       features: ["Express Delivery", "Temperature Control", "Dangerous Goods"],
//       color: "from-purple-500 to-pink-500",
//       image: airFreightImg
//     },
//     {
//       icon: <Truck className="w-8 h-8" />,
//       title: "Ground Transport",
//       description: "Reliable inland transport with full tracking. First-mile, last-mile, and cross-border trucking.",
//       features: ["Door-to-Door", "Cross-Border", "Real-Time GPS"],
//       color: "from-orange-500 to-red-500",
//       image: groundTransportImg
//     },
//     {
//       icon: <FileText className="w-8 h-8" />,
//       title: "Customs & Compliance",
//       description: "Expert customs brokerage and documentation. Navigate complex regulations with confidence.",
//       features: ["Import/Export Docs", "Duty Optimization", "Trade Compliance"],
//       color: "from-green-500 to-emerald-500",
//       image: customsComplianceImg
//     }
//   ];
 
//   const galleryImages = [
//     {
//       url: galleryContainersImg,
//       title: "Container Shipping",
//       description: "Global freight solutions"
//     },
//     {
//       url: galleryPortImg,
//       title: "Port Operations",
//       description: "Efficient cargo handling"
//     },
//     {
//       url: galleryAircraftImg,
//       title: "Cargo Aircraft",
//       description: "Air freight excellence"
//     },
//     {
//       url: galleryWarehouseImg,
//       title: "Warehouse Logistics",
//       description: "Storage & distribution"
//     }
//   ];
 
//   const platformFeatures = [
//     {
//       icon: <Globe className="w-12 h-12" />,
//       title: "Global Reach, Local Expertise",
//       description: "Connected to major trade corridors across India, Middle East, Europe, and Southeast Asia with on-ground support.",
//       image: globalReachImg
//     },
//     {
//       icon: <Clock className="w-12 h-12" />,
//       title: "Real-Time Visibility",
//       description: "Track every shipment from factory floor to customer door with live updates and predictive ETAs.",
//       image: trackingDashboardImg
//     },
//     {
//       icon: <TrendingUp className="w-12 h-12" />,
//       title: "Cost Optimization",
//       description: "Smart routing algorithms and consolidated shipping reduce costs by up to 30% without compromising speed.",
//       image: costOptimizationImg
//     },
//     {
//       icon: <Shield className="w-12 h-12" />,
//       title: "Risk Management",
//       description: "Comprehensive cargo insurance, compliance monitoring, and proactive issue resolution to protect your shipments.",
//       image: riskManagementImg
//     }
//   ];
//   const tradeSteps = [
//     { Icon: Globe, title: "Indian Manufacturers" },
//     { Icon: ClipboardList, title: "Product Registration" },
//     { Icon: ShieldCheck, title: "Quality Check" },
//     { Icon: Package, title: "Packaging" },
//     { Icon: Ship, title: "Logistics" },
//     { Icon: Globe, title: "International Buyers" },
//     { Icon: Briefcase, title: "Market Entry" },
//     { Icon: Handshake, title: "Partnership" },
//     { Icon: TrendingUp, title: "Growth" },
//     { Icon: Star, title: "Success" },
//   ];
//  const allSteps = [...tradeSteps, ...tradeSteps];
//   const values = [
//     {
//       icon: "network",
//       title: "Global Network",
//       description: "Connected to major trade routes across Asia and Europe with strategic partnerships worldwide.",
//       image: valueNetworkImg
//     },
//     {
//       icon: "tracking",
//       title: "Real-Time Tracking",
//       description: "Monitor your shipments 24/7 with advanced GPS and IoT technology for complete visibility.",
//       image: valueTrackingImg
//     },
//     {
//       icon: "cost",
//       title: "Cost Efficiency",
//       description: "Optimized routing and consolidated shipping solutions to maximize value and reduce expenses.",
//       image: valueCostImg
//     },
//     {
//       icon: "security",
//       title: "Secure & Reliable",
//       description: "Comprehensive insurance coverage and proactive risk management to protect your valuable cargo.",
//       image: valueSecurityImg
//     }
//   ];
//  const sectors = [
//     {
//       image: medicalDevicesImg,
//       title: "Medical Devices",
//       description: "Compliant sourcing for global healthcare needs.",
//       badgeText: "ISO Certified Suppliers",
//       badgeVariant: "default" as const,
//     },
//     {
//       image: agricultureImg,
//       title: "Agriculture",
//       description: "Sustainable Indian farm-to-table solutions.",
//       badgeText: "Fresh & Organic",
//       badgeVariant: "success" as const,
//     },
//     {
//       image: itHardwareImg,
//       title: "IT Hardware",
//       description: "Reliable supply chains for cutting-edge devices.",
//       badgeText: "Tech Excellence",
//       badgeVariant: "info" as const,
//     },
//     {
//       image: packagedFoodImg,
//       title: "Packaged Food",
//       description: "Quality-assured exports meeting international standards.",
//       badgeText: "FSSAI Certified",
//       badgeVariant: "accent" as const,
//     },
//   ];
//   const testimonials = [
//     {
//       name: "Rajesh Sharma",
//       company: "Agri Export Corp",
//       text: "T-ImoExo transformed our export operations. Their end-to-end solution helped us scale from regional to international markets in just 6 months.",
//       rating: 5,
//       image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80"
//     },
//     {
//       name: "Sarah Al-Mahmoud",
//       company: "Gulf Trading LLC",
//       text: "The visibility and control we get through T-ImoExo is unmatched. We always know where our shipments are and when they'll arrive.",
//       rating: 5,
//       image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80"
//     },
//     {
//       name: "Michael Chen",
//       company: "Pacific Manufacturing",
//       text: "Outstanding customs support. They navigated complex regulations seamlessly, saving us time and reducing our compliance risks significantly.",
//       rating: 5,
//       image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80"
//     }
//   ];
 
//   const manufacturersProcess = [
//     {
//       number: "1",
//       icon: <PackageOpen className="w-8 h-8" />,
//       title: "Share Product Details",
//       description: "Tell us about your products, capacity, and export goals."
//     },
//     {
//       number: "2",
//       icon: <Users className="w-8 h-8" />,
//       title: "We Match with Buyers",
//       description: "Our network connects you with verified international buyers."
//     },
//     {
//       number: "3",
//       icon: <FileText className="w-8 h-8" />,
//       title: "Handle Docs & Logistics",
//       description: "We manage all paperwork, customs, and shipping arrangements."
//     },
//     {
//       number: "4",
//       icon: <CheckCircle2 className="w-8 h-8" />,
//       title: "Close the Deal & Follow Up",
//       description: "Complete the transaction with ongoing support and follow-up."
//     }
//   ];
 
//   const buyersProcess = [
//     {
//       number: "1",
//       icon: <ShoppingCart className="w-8 h-8" />,
//       title: "Define Sourcing Needs",
//       description: "Share your product requirements, quantities, and quality standards."
//     },
//     {
//       number: "2",
//       icon: <Boxes className="w-8 h-8" />,
//       title: "We Curate Indian Suppliers",
//       description: "Access our vetted network of reliable Indian manufacturers."
//     },
//     {
//       number: "3",
//       icon: <Ship className="w-8 h-8" />,
//       title: "Ensure Compliance & Shipping",
//       description: "We handle all compliance, quality checks, and logistics."
//     },
//     {
//       number: "4",
//       icon: <CheckCircle2 className="w-8 h-8" />,
//       title: "Secure Delivery & Support",
//       description: "Track your shipment and receive ongoing support."
//     }
//   ];
 
//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
//     }, 5000);
//     return () => clearInterval(timer);
//   }, []);
 
//   return (
//     <div className="min-h-screen bg-white text-gray-900 overflow-hidden">
//       {/* Navigation */}
     
//       {/* Hero Section */}
//       <section className="min-h-screen flex items-center justify-center px-4 py-20 relative overflow-hidden">
//       {/* Background Video */}
//       <video
//         autoPlay
//         loop
//         muted
//         playsInline
//         className="absolute inset-0 w-full h-full object-cover opacity-60"
//       >
//         <source src="/hero-video.mp4" type="video/mp4" />
//       </video>

//       {/* Overlay */}
//       <div className="absolute inset-0 bg-white/30" />

//       {/* Hero Content */}
//       <div className="max-w-7xl w-full relative z-10">
//         <div className="text-center mb-12 animate-fade-in-down">
//           <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4 bg-gradient-to-r from-[hsl(var(--brand-blue))] to-[hsl(var(--brand-green))] bg-clip-text text-transparent">
//             Global Trade Made Simple
//           </h1>
//           <p className="text-xl md:text-2xl text-[hsl(var(--brand-blue))] mb-3 font-semibold">
//             Connecting Indian Manufacturers with the World
//           </p>
//           <p className="text-lg md:text-xl text-[hsl(var(--brand-green))] mb-10">
//             Your End-to-End International Trading Partner
//           </p>

//           {/* CTA Buttons */}
//           <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
//             {/* Start Trading → Buyer Form */}
//             <Button
//               size="lg"
//               onClick={() => setShowBuyerForm(true)}
//               className="text-lg px-8 py-6 bg-gradient-to-r from-[hsl(var(--brand-blue))] to-[hsl(var(--brand-green))] hover:opacity-90 transition-opacity flex items-center"
//             >
//               Start Trading
//               <ArrowRight className="ml-2" size={20} />
//             </Button>

//             {/* Learn More → Manufacturer Form */}
//             <Button
//               size="lg"
//               variant="outline"
//               onClick={() => setShowManufacturerForm(true)}
//               className="text-lg px-8 py-6 border-2 border-[hsl(var(--brand-blue))] text-[hsl(var(--brand-blue))] hover:bg-[hsl(var(--brand-blue))]/10 flex items-center"
//             >
//               Learn More
//             </Button>
//           </div>
//         </div>

//         {/* Trade Journey Visualization */}
//         <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl animate-fade-in">
//           <h3 className="text-center text-2xl font-bold text-[hsl(var(--brand-blue))] mb-6">
//             Your Trade Journey
//           </h3>

//           <div className="overflow-hidden relative">
//             <div className="flex gap-6 animate-scroll-left">
//               {allSteps.map((step, index) => (
//                 <div
//                   key={index}
//                   className="flex items-center gap-6 flex-shrink-0"
//                 >
//                   <div className="min-w-[180px] flex flex-col items-center justify-center p-5 text-center hover:scale-110 transition-all duration-300 cursor-pointer">
//                     <step.Icon
//                       size={64}
//                       className="text-[hsl(var(--brand-blue))] mb-4 drop-shadow-lg"
//                       strokeWidth={1.5}
//                     />
//                     <div className="text-sm font-semibold text-[hsl(var(--brand-blue))] leading-tight">
//                       {step.title}
//                     </div>
//                   </div>
//                   {index < allSteps.length - 1 && (
//                     <div className="text-[hsl(var(--brand-green))] text-3xl flex-shrink-0 opacity-60 font-bold">
//                       →
//                     </div>
//                   )}
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Phase Tags */}
//           <div className="flex flex-wrap justify-center gap-4 mt-8">
//             {[
//               "📤 Export Process",
//               "📥 Import Solutions",
//               "🌐 Global Network",
//             ].map((text, idx) => (
//               <div
//                 key={idx}
//                 className="px-5 py-2 bg-gradient-to-r from-[hsl(var(--brand-blue))]/10 to-[hsl(var(--brand-green))]/10 rounded-full text-[hsl(var(--brand-blue))] text-sm font-semibold border-2 border-[hsl(var(--brand-blue))]/30"
//               >
//                 {text}
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Buyer Inquiry Modal */}
//       <AnimatePresence>
//         {showBuyerForm && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
//             onClick={() => setShowBuyerForm(false)}
//           >
//             <motion.div
//               initial={{ scale: 0.9, opacity: 0, y: 20 }}
//               animate={{ scale: 1, opacity: 1, y: 0 }}
//               exit={{ scale: 0.9, opacity: 0, y: 20 }}
//               transition={{ type: "spring", duration: 0.5 }}
//               onClick={(e) => e.stopPropagation()}
//               className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl relative max-h-[80vh] mt-[100px] overflow-y-auto"
//             >
//               <button
//                 onClick={() => setShowBuyerForm(false)}
//                 className="sticky top-4 right-4 float-right text-gray-400 hover:text-gray-600 z-10 bg-white rounded-full p-1.5 hover:bg-gray-100 transition-colors shadow-md"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//               <BuyerInquiryForm />
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       {/* Manufacturer Inquiry Modal */}
//       <AnimatePresence>
//         {showManufacturerForm && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
//             onClick={() => setShowManufacturerForm(false)}
//           >
//             <motion.div
//               initial={{ scale: 0.9, opacity: 0, y: 20 }}
//               animate={{ scale: 1, opacity: 1, y: 0 }}
//               exit={{ scale: 0.9, opacity: 0, y: 20 }}
//               transition={{ type: "spring", duration: 0.5 }}
//               onClick={(e) => e.stopPropagation()}
//               className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl relative max-h-[80vh] mt-[100px] overflow-y-auto"
//             >
//               <button
//                 onClick={() => setShowManufacturerForm(false)}
//                 className="sticky top-4 right-4 float-right text-gray-400 hover:text-gray-600 z-10 bg-white rounded-full p-1.5 hover:bg-gray-100 transition-colors shadow-md"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//               <ManufacturerInquiryForm />
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </section>
//     <VideoSection />
//    <main className="bg-gray-50">
//   <section className="container mx-auto px-4 py-16 md:py-24">
//     <header className="mb-16 text-center">
//          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900">
//            Expertise Across <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">  Key Sectors
// </span>
//           </h2>
//       <p className="text-lg text-gray-600 md:text-xl">
//         Specialized solutions tailored to your industry
//       </p>
//     </header>
 
//     {/* Proper grid layout */}
// <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 justify-items-center">
//   {sectors.map((sector, index) => (
//     <SectorCard key={index} {...sector} />
//   ))}
// </div>
 
 
 
//   </section>
// </main>
 
//   <section className="py-16 bg-gray-50">
//       <div className="max-w-7xl mx-auto px-6 text-center">
//     <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900">
//         Our Core
//  <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent"> Services</span>
//           </h2>
//         <p className="text-gray-600 mb-12 text-lg">
//           From Sourcing to Seamless Delivery
//         </p>
 
//        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
//   {services2.map((service, index) => (
//     <div
//       key={index}
//       className="
//         bg-white
//         rounded-2xl
//         shadow-md
//         border border-gray-100
//         p-6
//         text-left
//         transition-all
//         duration-300
//         ease-in-out
//         hover:scale-105
//         hover:shadow-xl
//         hover:border-blue-200
//         hover:bg-gradient-to-b
//         hover:from-blue-50
//         hover:to-white
//       "
//     >
//       <div className="flex items-center justify-center w-14 h-14 bg-blue-50 rounded-xl mb-5 transition-transform duration-300 group-hover:rotate-6">
//         {service.icon}
//       </div>
//       <h3 className="text-xl font-semibold mb-3 text-gray-900 group-hover:text-blue-600">
//         {service.title}
//       </h3>
//       <p className="text-gray-600 leading-relaxed">
//         {service.description}
//       </p>
//     </div>
//   ))}
// </div>
 
//       </div>
//     </section>
//       {/* Services Section */}
//       <section className="py-24 bg-gradient-to-b from-white to-gray-50">
//         <div className="container mx-auto px-6">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             className="text-center mb-16"
//           >
//              <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-gray-900">
//               Complete <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">Freight Solutions </span>
//             </h2>
//             <p className="text-xl text-gray-600 max-w-2xl mx-auto">
//               One platform for all your shipping needs. Ocean, air, and ground freight with full visibility.
//             </p>
//           </motion.div>
 
//           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
//             {services.map((service, i) => (
//               <motion.div
//                 key={i}
//                 initial={{ opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ delay: i * 0.1 }}
//                 whileHover={{
//                   y: -10,
//                   scale: 1.02
//                 }}
//                 className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-gray-200 group"
//               >
//                 <div className="relative h-48 overflow-hidden">
//                   <motion.img
//                     src={service.image}
//                     alt={service.title}
//                     className="w-full h-full object-cover"
//                     whileHover={{ scale: 1.1 }}
//                     transition={{ duration: 0.6 }}
//                   />
//                   <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
//                   {/* <div className={`absolute top-4 right-4 w-12 h-12 rounded-lg bg-gradient-to-br ${service.color} flex items-center justify-center text-white shadow-lg`}>
//                     {service.icon}
//                   </div> */}
//                 </div>
 
//                 <div className="p-6">
//                   <h3 className="text-xl font-bold mb-3 text-gray-900">{service.title}</h3>
//                   <p className="text-gray-600 mb-4 text-sm">{service.description}</p>
//                   <ul className="space-y-2">
//                     {service.features.map((feature, j) => (
//                       <li key={j} className="flex items-center space-x-2 text-sm text-gray-600">
//                         <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
//                         <span>{feature}</span>
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>
 
//       {/* 3D Gallery */}
//       {/* Simple Process Section */}
//       <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
//         <div className="container mx-auto px-6">
//           {/* Section Header */}
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             className="text-center mb-12"
//           > <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-gray-900">
//                Simple  <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">Process</span>
//             </h2>
           
//             <p className="text-xl text-gray-600">Tailored for Your Role</p>
//           </motion.div>
 
//           {/* Tab Buttons */}
//           <div className="flex flex-col sm:flex-row gap-4 max-w-3xl mx-auto mb-12">
//             <motion.button
//               whileHover={{ scale: 1.02 }}
//               whileTap={{ scale: 0.98 }}
//               onClick={() => setActiveProcessTab('manufacturers')}
//               className={`flex-1 py-4 px-8 rounded-xl font-semibold text-lg transition-all ${
//                 activeProcessTab === 'manufacturers'
//                   ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg'
//                   : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
//               }`}
//             >
//               For Manufacturers
//             </motion.button>
//             <motion.button
//               whileHover={{ scale: 1.02 }}
//               whileTap={{ scale: 0.98 }}
//               onClick={() => setActiveProcessTab('buyers')}
//               className={`flex-1 py-4 px-8 rounded-xl font-semibold text-lg transition-all ${
//                 activeProcessTab === 'buyers'
//                   ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg'
//                   : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
//               }`}
//             >
//               For Buyers
//             </motion.button>
//           </div>
 
//           {/* Process Steps */}
//           {/* <AnimatePresence mode="wait"> */}
//             <motion.div
//               key={activeProcessTab}
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -20 }}
//               transition={{ duration: 0.3 }}
//               className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
//             >
//               {(activeProcessTab === 'manufacturers' ? manufacturersProcess : buyersProcess).map((step, i) => (
//                 <motion.div
//                   key={i}
//                   initial={{ opacity: 0, y: 30 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   viewport={{ once: true }}
//                   transition={{ delay: i * 0.1 }}
//                   whileHover={{ y: -5 }}
//                   className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all border border-gray-200"
//                 >
//                   {/* Step Number */}
//                   <div className="flex items-start justify-between mb-4">
//                     <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-white font-bold shadow-md">
//                       {step.number}
//                     </div>
//                   </div>
 
//                   {/* Icon */}
//                   <div className="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 mb-4">
//                     {step.icon}
//                   </div>
 
//                   {/* Title & Description */}
//                   <h3 className="text-lg font-bold text-gray-900 mb-2">
//                     {step.title}
//                   </h3>
//                   <p className="text-sm text-gray-600 leading-relaxed">
//                     {step.description}
//                   </p>
//                 </motion.div>
//               ))}
//             </motion.div>
//           {/* </AnimatePresence> */}
//         </div>
//       </section>
 
 
//       {/* Platform Features with 3D Globe */}
//       <section className="py-24 bg-gradient-to-br from-blue-50 via-white to-cyan-50 relative overflow-hidden">
//         <motion.div
//           animate={{ rotate: 360 }}
//           transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
//           className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-200 to-cyan-200 rounded-full blur-3xl opacity-50"
//         />
 
//         <div className="container mx-auto px-6 relative ">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             className="text-center mb-16"
//           >
//             <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-gray-900">
//               Why Choose <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">T-ImoExo</span>
//             </h2>
//             <p className="text-xl text-gray-600 max-w-2xl mx-auto">
//               Modern logistics technology meets decades of trade expertise
//             </p>
//           </motion.div>
 
//           {/* <div className="mb-16">
//             <motion.div
//               initial={{ opacity: 0, scale: 0.8 }}
//               whileInView={{ opacity: 1, scale: 1 }}
//               viewport={{ once: true }}
//               className="max-w-2xl mx-auto rounded-2xl overflow-hidden shadow-2xl border border-gray-200 relative"
//             >
//               <img
//                 src={globalReachImg}
//                 alt="Global logistics network"
//                 className="w-full h-[400px] object-cover"
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 via-transparent to-transparent" />
//             </motion.div>
//           </div> */}
 
//           <div className="grid md:grid-cols-2 gap-8">
//             {platformFeatures.map((feature, i) => (
//               <motion.div
//                 key={i}
//                 initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
//                 whileInView={{ opacity: 1, x: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ delay: i * 0.2 }}
//                 whileHover={{
//                   scale: 1.02,
//                   y: -5
//                 }}
//                 className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-gray-200"
//               >
//                 <div className="grid md:grid-cols-2 gap-0">
//                   <div className="relative h-64 md:h-auto overflow-hidden">
//                     <motion.img
//                       src={feature.image}
//                       alt={feature.title}
//                       className="w-full h-full object-cover"
//                       whileHover={{ scale: 1.1 }}
//                       transition={{ duration: 0.6 }}
//                     />
//                     <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-transparent" />
//                   </div>
 
//                   <div className="p-8 flex flex-col justify-center">
//                     <motion.div
//                       whileHover={{ rotate: 360 }}
//                       transition={{ duration: 0.6 }}
//                       className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-white shadow-lg mb-4"
//                     >
//                       {feature.icon}
//                     </motion.div>
//                     <h3 className="text-2xl font-bold mb-3 text-gray-900">{feature.title}</h3>
//                     <p className="text-gray-600">{feature.description}</p>
//                   </div>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>
//  <section className="relative py-24 overflow-hidden bg-white">
//       {/* Animated Grid Background */}
//       <div className="absolute inset-0 opacity-5">
//         <div className="absolute inset-0 bg-[linear-gradient(to_right,#0891b2_1px,transparent_1px),linear-gradient(to_bottom,#0891b2_1px,transparent_1px)] bg-[size:4rem_4rem]" />
//       </div>
 
//       {/* Glowing Orbs */}
//       <motion.div
//         className="absolute top-20 left-10 w-72 h-72 bg-cyan-400/10 rounded-full blur-3xl"
//         animate={{
//           scale: [1, 1.2, 1],
//           opacity: [0.1, 0.15, 0.1],
//         }}
//         transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
//       />
//       <motion.div
//         className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
//         animate={{
//           scale: [1.2, 1, 1.2],
//           opacity: [0.1, 0.15, 0.1],
//         }}
//         transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
//       />
 
//       {/* Animated Lines */}
//       <motion.div
//         className="absolute inset-0 opacity-5"
//         animate={{
//           backgroundPosition: ['0% 0%', '100% 100%'],
//         }}
//         transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
//         style={{
//           backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 2rem, rgba(8, 145, 178, 0.3) 2rem, rgba(8, 145, 178, 0.3) 4rem)',
//         }}
//       />
 
//       <div className="relative container mx-auto px-6 text-center">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.6 }}
//           className="mb-16"
//         >
//           <h2 className="text-4xl md:text-6xl font-bold mb-4 text-slate-900">
//             Powered by  <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">Reliability</span>
//           </h2>
//           <p className="text-slate-600 text-lg max-w-2xl mx-auto">
//           Trusted for a Decade of Global Trade
 
 
//           </p>
//         </motion.div>
 
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
//           {stats.map((stat, index) => {
//             const Icon = stat.icon;
//             return (
//               <motion.div
//                 key={index}
//                 initial={{ opacity: 0, y: 40 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ delay: index * 0.1, duration: 0.6 }}
//                 whileHover={{
//                   y: -8,
//                   transition: { duration: 0.3 }
//                 }}
//                 className="group relative"
//               >
//                 {/* Card Glow Effect */}
//                 <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100" />
               
//                 {/* Card Content */}
//                 <div className="relative p-8 bg-white backdrop-blur-xl rounded-2xl border border-slate-200 shadow-lg transition-all duration-500 group-hover:border-cyan-400/50 group-hover:shadow-cyan-500/20">
//                   {/* Icon */}
//                   <motion.div
//                     className="mb-6 inline-flex p-4 rounded-xl bg-gradient-to-br from-cyan-50 to-blue-50 border border-cyan-200"
//                     whileHover={{ rotate: 360 }}
//                     transition={{ duration: 0.6 }}
//                   >
//                     <Icon className="w-8 h-8 text-cyan-600" />
//                   </motion.div>
 
//                   {/* Number */}
//                   <motion.div
//                     className={`text-5xl md:text-6xl font-extrabold mb-3 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}
//                     animate={{
//                       scale: [1, 1.02, 1],
//                     }}
//                     transition={{
//                       duration: 4,
//                       repeat: Infinity,
//                       ease: "easeInOut",
//                       delay: index * 0.3,
//                     }}
//                   >
//                     <StatsCounter end={stat.value} suffix={stat.suffix} />
//                   </motion.div>
 
//                   {/* Label */}
//                   <p className="text-slate-700 font-medium text-lg tracking-wide">
//                     {stat.label}
//                   </p>
 
//                   {/* Decorative Line */}
//                   <motion.div
//                     className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent"
//                     initial={{ scaleX: 0 }}
//                     whileInView={{ scaleX: 1 }}
//                     viewport={{ once: true }}
//                     transition={{ delay: index * 0.1 + 0.5, duration: 0.8 }}
//                   />
//                 </div>
//               </motion.div>
//             );
//           })}
//         </div>
 
//         {/* Bottom CTA */}
 
//       </div>
 
//       {/* Bottom Gradient Overlay */}
//       <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-slate-50 to-transparent" />
//     </section>
     
 
//       {/* Testimonials */}
//       <section className="py-24 bg-gray-50">
//         <div className="container mx-auto px-6">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             className="text-center mb-16"
//           >
//             <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-gray-900">
//               Trusted by <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">Global Businesses</span>
//             </h2>
//           </motion.div>
 
//           <div className="max-w-4xl mx-auto">
//             <motion.div
//               key={currentTestimonial}
//               initial={{ opacity: 0, x: 100 }}
//               animate={{ opacity: 1, x: 0 }}
//               className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-12 border border-gray-200"
//             >
//               <div className="flex flex-col md:flex-row items-center gap-8">
//                 <motion.img
//                   src={testimonials[currentTestimonial].image}
//                   alt={testimonials[currentTestimonial].name}
//                   className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg"
//                   whileHover={{ scale: 1.1, rotate: 5 }}
//                 />
//                 <div className="flex-1 text-center md:text-left">
//                   <div className="flex justify-center md:justify-start mb-4">
//                     {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
//                       <Award key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
//                     ))}
//                   </div>
//                   <p className="text-xl text-gray-700 mb-6 italic">
//                     "{testimonials[currentTestimonial].text}"
//                   </p>
//                   <div className="font-semibold text-gray-900">{testimonials[currentTestimonial].name}</div>
//                   <div className="text-sm text-gray-600">{testimonials[currentTestimonial].company}</div>
//                 </div>
//               </div>
//             </motion.div>
 
//             <div className="flex justify-center space-x-2 mt-8">
//               {testimonials.map((_, i) => (
//                 <button
//                   key={i}
//                   onClick={() => setCurrentTestimonial(i)}
//                   className={`w-3 h-3 rounded-full transition-all ${
//                     i === currentTestimonial ? 'bg-blue-600 w-8' : 'bg-gray-400'
//                   }`}
//                 />
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>
 
//       {/* CTA Section */}
// <section className="py-24 bg-white relative overflow-hidden">
//   {/* Black Plus Pattern Background */}
//   <div
//     className="absolute inset-0"
//     style={{
//       backgroundColor: "#rgb(176,176,176)",
//       backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Cpath d='M22 20h-2v-2h-2v2h-2v2h2v2h2v-2h2z'/%3E%3C/g%3E%3C/svg%3E")`,
//       backgroundRepeat: "repeat",
//       backgroundSize: "40px 40px",
//     }}
//   />
 
//   <div className="container mx-auto px-6 relative ">
//     {/* Your existing content remains the same */}
//     <motion.div
//       initial={{ opacity: 0, scale: 0.9 }}
//       whileInView={{ opacity: 1, scale: 1 }}
//       viewport={{ once: true }}
//       className="text-center max-w-3xl mx-auto"
//     >
//       <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-gray-900">
//         Ready to Connect Globally?
//       </h2>
//       <p className="text-xl mb-10 text-gray-600">
//         Let's Start Your Trade Journey Today
//       </p>
 
//       <div className="flex flex-col sm:flex-row gap-4 justify-center mb-5">
//         {/* Buyer Inquiry */}
//         <motion.button
//           initial={{ opacity: 0, x: -20 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ delay: 0.6 }}
//           whileHover={{ scale: 1.02 }}
//           whileTap={{ scale: 0.98 }}
//           onClick={() => setShowBuyerForm(true)}
//           className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-lg font-semibold flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transition-all"
//         >
//           <ClipboardList className="w-5 h-5" />
//           <span>Buyer Inquiry</span>
//         </motion.button>
 
//         {/* Manufacturer Inquiry */}
//         <motion.button
//           initial={{ opacity: 0, x: 20 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ delay: 0.7 }}
//           whileHover={{ scale: 1.02 }}
//           whileTap={{ scale: 0.98 }}
//           onClick={() => setShowManufacturerForm(true)}
//           className="px-6 py-3 bg-white border-2 border-blue-600 text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-all flex items-center justify-center space-x-2 shadow-md hover:shadow-lg"
//         >
//           <ArrowRight className="w-5 h-5" />
//           <span>Manufacturer Inquiry</span>
//         </motion.button>
//       </div>
//     </motion.div>
//   </div>
// </section>
 
 
 
//       {/* Footer */}
     
//     </div>
//   );
// };
 
// export default Home;
