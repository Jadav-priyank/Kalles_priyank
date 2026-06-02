import { useState } from "react";
import ausFlag from "../assets/aus.svg";
import home from "../assets/home_new_furniture.webp";
import homeKids from "../assets/home_kids.webp";
import homeSport from "../assets/home_sport.jpg";
import men from "../assets/men.webp";
import women from "../assets/women.webp";

import {
  Search,
  User,
  Heart,
  ShoppingCart,
  MapPin,
  Phone,
  Mail,
  ChevronDown,
  Menu,
  X,
   LayoutGrid,
} from "lucide-react";

function Navbar() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCurrencyOpen, setIsCurrencyOpen] = useState(false);
  const [currencySearch, setCurrencySearch] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileHomeOpen, setIsMobileHomeOpen] = useState(false);

  const currencies = [
    { code: "AUD", symbol: "$", country: "Australia" },
    { code: "EUR", symbol: "€", country: "Austria" },
    { code: "USD", symbol: "$", country: "United States" },
    { code: "GBP", symbol: "£", country: "United Kingdom" },
    { code: "CAD", symbol: "$", country: "Canada" },
  ];

  const homeDemos = [
    { name: "Home New Furniture", badge: "New", image: home },
    { name: "Home Kids & Accessories", badge: "New", image: homeKids },
    { name: "Home Sport Accessories", badge: "New", image: homeSport },
    { name: "Home Organic", badge: "", image: homeKids },
    { name: "Home Organic 02", badge: "New", image: home },
    { name: "Home Nutri - Vitamin", badge: "", image: homeKids },
    { name: "Home Medical", badge: "", image: homeSport },
    { name: "Home Hiking", badge: "", image: home },
    { name: "Home Digital", badge: "", image: homeKids },
    { name: "Home Fashion default", badge: "", image: homeSport },
  ];

  const shopDemos = [
    { name: "Men", image: men },
    { name: "Women", image: women },
  ];

  const filteredCurrencies = currencies.filter(
    (currency) =>
      currency.country.toLowerCase().includes(currencySearch.toLowerCase()) ||
      currency.code.toLowerCase().includes(currencySearch.toLowerCase()),
  );

  return (
    <>
      {/* Top Header*/}
      <div className="hidden lg:block bg-gray-100">
        <div className="mx-auto flex justify-between items-center px-6 py-2 text-sm">
          {/* Left */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Phone size={16} />
              <span className="cursor-pointer hover:text-blue-500 transition-colors">
                +0123456789
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Mail size={16} />
              <span className="cursor-pointer hover:text-blue-500 transition-colors">
                kalles@domain.com
              </span>
            </div>
          </div>

          {/* Center */}
          <div>
            <p>
              Summer sale discount off{" "}
              <span className="text-red-500 font-semibold">50%!</span> Shop Now
            </p>
          </div>

          {/* Right */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 cursor-pointer">
              <MapPin size={16} />
              <span className="cursor-pointer hover:text-blue-500 transition-colors">
                Location
              </span>
            </div>

            <div className="relative">
              <button
                className="flex items-center gap-1 cursor-pointer"
                onClick={() => setIsCurrencyOpen(!isCurrencyOpen)}
              >
                <img src={ausFlag} alt="flag" className="w-4 h-4" />
                <span className="cursor-pointer hover:text-blue-500 transition-colors">
                  USD
                </span>
                <ChevronDown size={14} />
              </button>

              {isCurrencyOpen && (
                <div className="fixed right-0 top-10 bg-white shadow-lg rounded-lg py-2 w-72 z-50">
                  <div className="px-4 py-2">
                    <input
                      type="text"
                      placeholder="Search country..."
                      value={currencySearch}
                      onChange={(e) => setCurrencySearch(e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                    />
                  </div>
                  {filteredCurrencies.length > 0 ? (
                    filteredCurrencies.map((currency) => (
                      <div
                        key={currency.code}
                        className="px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2"
                      >
                        <img src={ausFlag} alt="flag" className="w-5 h-5" />
                        <span>
                          {currency.code} {currency.symbol}
                        </span>
                        <span className="text-gray-500">
                          | {currency.country}
                        </span>
                      </div>
                    ))
                  ) : (
                    <div className="px-4 py-2 text-gray-500 text-sm">
                      No results found
                    </div>
                  )}
                </div>
              )}
            </div>
            <span className="cursor-pointer hover:text-blue-500 transition-colors">
              English
            </span>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      {isSearchOpen && (
        <div className="bg-gray-100 px-6 py-4">
          <div className="mx-auto max-w-2xl">
            <input
              type="text"
              placeholder="Search..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              autoFocus
            />
          </div>
        </div>
      )}

      {/* Main Navbar */}
      <nav className="relative mx-auto flex justify-between items-center px-4 lg:px-6 py-1 border-b border-gray-100 bg-white z-40">
        {/* Left Side: Hamburger Menu (Visible on Mobile/Tablet) & Logo */}
        <div className="flex items-center gap-4">
          <button
            className="lg:hidden text-gray-700 hover:text-black focus:outline-none"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu size={24} />
          </button>
          <h1 className="text-3xl lg:text-4xl tracking-wide font-semibold">
            kalles
          </h1>
        </div>

        {/* Center Navigation Menu (Desktop Only) */}
        <ul className="hidden lg:flex items-center gap-10 text-medium font-medium">
          <li className="group static text-gray-600 hover:text-blue-500 cursor-pointer py-4">
            <span className="flex items-center gap-1">
              Home <ChevronDown size={14} className="mt-0.5" />
            </span>

            {/* Desktop Mega Menu Container */}

            <div className="invisible group-hover:visible opacity-0 group-hover:opacity-100 absolute left-0 top-full w-full bg-white shadow-xl border-t border-gray-100 transition-all duration-500 z-50 py-8 px-4">
              <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-5 gap-x-3 gap-y-6 p-1">
                  {homeDemos.map((demo, index) => (
                    <div
                      key={index}
                      className="text-center group/item cursor-pointer p-1"
                    >
                      <div className="overflow-hidden relative max-w-[200px] mx-auto border-2 border-transparent p-2 hover:border-gray-700 transition-colors duration-200 rounded-md aspect-[4/5]">
                        <img
                          src={demo.image}
                          alt={demo.name}
                          className="w-full h-full object-cover block"
                        />
                        {demo.badge && (
                          <span
                            className={`absolute top-1.5 right-1.5 z-10 text-white text-[9px] uppercase font-bold px-1.5 py-0.5 rounded ${
                              demo.badge === "Sale"
                                ? "bg-orange-500"
                                : "bg-cyan-400"
                            }`}
                          >
                            {demo.badge}
                          </span>
                        )}
                        <div className="absolute bottom-0 left-0 w-full bg-white/90 backdrop-blur-sm py-2 px-1 border-t border-gray-100">
                          <p className="text-[14px] font-medium text-gray-800 hover:text-blue-500 transition-colors line-clamp-1 tracking-[0.1em]">
                            {demo.name}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-8 flex justify-center w-full">
                  <button className="bg-[#222] hover:bg-blue-500 text-white px-6 py-3 rounded-full text-[14px] font-semibold tracking-wide transition-colors shadow-md">
                    View all demos (54+) &gt;
                  </button>
                </div>
              </div>
            </div>
          </li>

          {/* Updated Shop Dropdown matching the requested Photo layout */}
          <li className="group static text-gray-600 hover:text-blue-500 cursor-pointer py-4">
            <span className="relative flex items-center gap-1">
              Shop <ChevronDown size={14} className="mt-0.5" />
              <span className="absolute -top-4 left-5 bg-cyan-400 text-white text-[9px] px-1.5 py-0.5 rounded uppercase font-bold scale-75">
                New
              </span>
            </span>

            {/* Shop Full-width Mega Menu Container */}
            <div className="invisible group-hover:visible opacity-0 group-hover:opacity-100 absolute left-0 top-full w-full bg-white shadow-xl border-t border-gray-100 transition-all duration-500 z-50 py-10 px-6">
              <div className="max-w-7xl mx-auto grid grid-cols-12 gap-6  text-[14px] text-left">
                {/* Column 1: Shop Pages */}
                <div className="col-span-2 pl-4">
                  <h3 className="font-bold text-gray-900 uppercase tracking-wider border-b border-gray-100 pb-2 mb-4 text-[13px]">
                    Shop Pages
                  </h3>
                  <ul className="flex flex-col gap-3.5 text-gray-500 tracking-[0.1em]">
                    <li className="hover:text-blue-500 transition-colors">
                      Grid layout
                    </li>
                    <li className="hover:text-blue-500 transition-colors">
                      Left sidebar
                    </li>
                    <li className="hover:text-blue-500 transition-colors">
                      Right sidebar
                    </li>
                    <li className="hover:text-blue-500 transition-colors">
                      Drawer sidebar
                    </li>
                    <li className="hover:text-blue-500 transition-colors">
                      Fullwidth
                    </li>
                  </ul>
                </div>

                {/* Column 2: Features */}
                <div className="col-span-2">
                  <h3 className="font-bold text-gray-900 uppercase tracking-wider border-b border-gray-100 pb-2 mb-4 text-[13px]">
                    Features
                  </h3>
                  <ul className="flex flex-col gap-3.5 text-gray-500 tracking-[0.1em]">
                    <li className="flex items-center justify-between hover:text-blue-500 transition-colors">
                      Pagination default{" "}
                      <span className="bg-red-500 text-white text-[9px] px-1 rounded font-bold uppercase tracking-wide mr-2">
                        Hot
                      </span>
                    </li>
                    <li className="hover:text-blue-500 transition-colors">
                      Load more
                    </li>
                    <li className="hover:text-blue-500 transition-colors">
                      Infinite scrolling
                    </li>
                    <li className="hover:text-blue-500 transition-colors">
                      Has progress bar
                    </li>
                    <li className="hover:text-blue-500 transition-colors">
                      Collection list
                    </li>
                    <li className="hover:text-blue-500 transition-colors">
                      Sub Collection
                    </li>
                    <li className="hover:text-blue-500 transition-colors">
                      List switcher
                    </li>
                    <li className="flex items-center justify-between hover:text-blue-500 transition-colors">
                      Banner Description{" "}
                      <span className="bg-green-600 text-white text-[9px] px-1 rounded font-bold uppercase tracking-wide mr-2">
                        Coming...
                      </span>
                    </li>
                    <li className="flex items-center justify-between hover:text-blue-500 transition-colors">
                      Multi shipping bar{" "}
                      <span className="bg-cyan-400 text-white text-[9px] px-1 rounded font-bold uppercase tracking-wide mr-2">
                        New
                      </span>
                    </li>
                  </ul>
                </div>

                {/* Column 3: Hover Style */}
                <div className="col-span-2">
                  <h3 className="font-bold text-gray-900 uppercase tracking-wider border-b border-gray-100 pb-2 mb-4 text-[13px]">
                    Hover Style
                  </h3>
                  <ul className="flex flex-col gap-3.5 text-gray-500 tracking-[0.1em]">
                    <li className="hover:text-blue-500 transition-colors">
                      Hover Style 1
                    </li>
                    <li className="hover:text-blue-500 transition-colors">
                      Hover Style 2
                    </li>
                    <li className="hover:text-blue-500 transition-colors">
                      Hover Style 3
                    </li>
                    <li className="hover:text-blue-500 transition-colors">
                      Hover Style 4
                    </li>
                    <li className="hover:text-blue-500 transition-colors">
                      Hover Style 5
                    </li>
                    <li className="hover:text-blue-500 transition-colors">
                      Hover Style 6
                    </li>
                  </ul>
                </div>

                {shopDemos.map((demo, index) => (
                  <div
                    key={index}
                    className="col-span-3 relative group/banner cursor-pointer overflow-hidden aspect-[4/5] rounded"
                  >
                    <div className="w-[90%]  h-[93%] overflow-hidden ">
                      <img
                        src={demo.image}
                        alt="Women Promo"
                        className="w-full h-full  object-covertransition-transform duration-500 group-hover/banner:scale-105 "
                      />
                    </div>
                    <div className="absolute inset-4 flex items-end justify-center pb-6">
                      <span className="bg-white tracking-[0.1em] text-gray-900 font-semibold px-6 py-2.5 shadow-md hover:bg-black hover:text-white transition-colors duration-300 min-w-[120px] text-center ">
                        {demo.name}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </li>

        <li className="group static flex items-center gap-1 text-gray-600 hover:text-blue-500 cursor-pointer py-4">
            Products<ChevronDown size={14} className="mt-0.5" />
            <div className="invisible group-hover:visible opacity-0 group-hover:opacity-100 absolute left-[9%] top-full w-[80%] bg-white shadow-xl border-t border-gray-100 transition-all duration-500 z-50 py-10 px-8">
              <div className="max-w-7xl mx-auto grid grid-cols-4 gap-9">
                
                {/* Column 1: Product Layouts */}
                <div className="text-left">
                  <h3 className="font-bold text-gray-800 uppercase text-[12px] tracking-widest border-b border-gray-100 pb-3 mb-4">Product Layouts</h3>
                  <ul className="space-y-3 text-[14px] text-gray-500 py-2 tracking-[0.1em]">
                    <li className="hover:text-blue-500">Product Left thumbnails</li>
                    <li className="hover:text-blue-500">Product Media 1 column</li>
                    <li className="hover:text-blue-500">Product Media 2 column</li>
                    <li className="hover:text-blue-500">Product Media Stacked</li>
                    <li className="hover:text-blue-500">Thumbnail carousel (Bottom)</li>
                    <li className="hover:text-blue-500">Thumbnail carousel (Right)</li>
                    <li className="hover:text-blue-500">Without Thumbnails</li>
                    <li className="hover:text-blue-500">Product Left Sidebar</li>
                    <li className="hover:text-blue-500">Product Right Sidebar</li>
                    <li className="hover:text-blue-500">Product Drawer Sidebar</li>
                    <li className="hover:text-blue-500">Product Tab Accordions</li>
                    <li className="hover:text-blue-500">Product Tab Accordions Inner</li>
                    <li className="hover:text-blue-500">Product ATC Full</li>
                    <li className="hover:text-blue-500">Product FullWidth</li>
                  </ul>
                </div>

                {/* Column 2: Product Details */}
                <div className="text-left">
                  <h3 className="font-bold text-gray-800 uppercase text-[12px] tracking-widest border-b border-gray-100 pb-3 mb-4">Product Details</h3>
                  <ul className="space-y-3 text-[14px] py-2 text-gray-500 tracking-[0.1em]">
                    <li className="hover:text-blue-500">External/Affiliate Product</li>
                    <li className="flex items-center gap-2 hover:text-blue-500">Product Simple <span className="bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded font-bold uppercase">Hot</span></li>
                    <li className="hover:text-blue-500">Product Group</li>
                    <li className="hover:text-blue-500">Variant Picker</li>
                    <li className="hover:text-blue-500">Inner Zoom #1</li>
                    <li className="hover:text-blue-500">Inner Zoom #2</li>
                    <li className="hover:text-blue-500">External Zoom</li>
                    <li className="hover:text-blue-500">PhotoSwipe Popup</li>
                    <li className="hover:text-blue-500">Product Video</li>
                    <li className="flex items-center gap-2 hover:text-blue-500">Product 3D, AR models <span className="bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded font-bold uppercase">Hot</span></li>
                    <li className="flex items-center gap-2 hover:text-blue-500">Line item property <span className="bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded font-bold uppercase">Hot</span></li>
                    <li className="flex items-center gap-2 hover:text-blue-500">Linked products <span className="bg-cyan-400 text-white text-[10px] px-1.5 py-0.5 rounded font-bold uppercase">New</span></li>
                    <li className="hover:text-blue-500 leading-tight">Recipient information form for gift card products</li>
                  </ul>
                </div>

                {/* Column 3: Product Swatch */}
                <div className="text-left">
                  <h3 className="font-bold text-gray-800 uppercase text-[12px] tracking-widest border-b border-gray-100 pb-3 mb-4">Product Swatch</h3>
                  <ul className="space-y-3 text-[14px] py-2 text-gray-500 tracking-[0.1em]">
                    <li className="hover:text-blue-500">Product Color Swatch</li>
                    <li className="hover:text-blue-500">Product Gallery Swatch</li>
                    <li className="hover:text-blue-500">Product Images Swatch</li>
                    <li className="hover:text-blue-500">Swatch Rectangle</li>
                    <li className="hover:text-blue-500">Swatch Rectangle Size</li>
                    <li className="hover:text-blue-500">Swatch Radio</li>
                    <li className="hover:text-blue-500">Swatch Color Radio</li>
                    <li className="hover:text-blue-500">Swatch Simple</li>
                    <li className="hover:text-blue-500">Swatch Simple Color</li>
                  </ul>
                </div>

                {/* Column 4: Product Features */}
                <div className="text-left">
                  <h3 className="font-bold text-gray-800 uppercase text-[12px] tracking-widest border-b border-gray-100 pb-3 mb-4">Product Features</h3>
                  <ul className="space-y-3 text-[14px] py-2 text-gray-500 tracking-[0.1em]">
                    <li className="flex items-center gap-2 hover:text-blue-500">Frequently Bought Together <span className="bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded font-bold uppercase">Hot</span></li>
                    <li className="hover:text-blue-500">Product Pre-orders</li>
                    <li className="hover:text-blue-500">Product Upsell Features</li>
                    <li className="hover:text-blue-500">Back in stock notification</li>
                    <li className="flex items-center gap-2 hover:text-blue-500">Pickup availability <span className="bg-cyan-400 text-white text-[10px] px-1.5 py-0.5 rounded font-bold uppercase">New</span></li>
                    <li className="flex items-center gap-2 hover:text-blue-500">Product group media <span className="bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded font-bold uppercase">Hot</span></li>
                    <li className="hover:text-blue-500">Size Guide HTML</li>
                    <li className="hover:text-blue-500">Delivery & Return</li>
                    <li className="hover:text-blue-500">Ask a Question</li>
                    <li className="hover:text-blue-500">Product Sticky</li>
                    <li className="hover:text-blue-500">360° product viewer</li>
                    <li className="hover:text-blue-500">Dynamic Checkout Buttons</li>
                    <li className="hover:text-blue-500">Sticky Add To Cart</li>
                    <li className="flex items-center gap-2 hover:text-blue-500">Complimentary products <span className="bg-cyan-400 text-white text-[10px] px-1.5 py-0.5 rounded font-bold uppercase">New</span></li>
                  </ul>
                </div>
              </div>
            </div>
          </li>


          <li className="text-gray-600 relative hover:text-blue-500 cursor-pointer py-4">
            Sale
            <span className="absolute top-0 left-5 bg-orange-500 text-white text-[9px] px-1.5 py-0.5 rounded-full uppercase font-bold scale-75">
              Sale
            </span>
          </li>

          <li className="group static flex items-center gap-1 text-gray-600 hover:text-cyan-500 cursor-pointer py-4">
            Pages <ChevronDown size={14} className="mt-0.5" />
            <div className="invisible group-hover:visible opacity-0 group-hover:opacity-100 absolute left-[14%] top-full w-[75%] bg-white shadow-xl border-t border-gray-100 transition-all duration-500 z-50 py-10 px-8">
              <div className="max-w-7xl mx-auto grid grid-cols-4 gap-7 text-left">
                
                {/* Column 1: Portfolio */}
                <div>
                  <h3 className="font-bold text-gray-900 uppercase text-[12px] tracking-widest border-b border-gray-100 pb-3 mb-4">Portfolio</h3>
                  <ul className="space-y-4 text-[14px] text-gray-500 tracking-[0.1em]">
                    <li className="hover:text-blue-500">Portfolio 2 Columns</li>
                    <li className="hover:text-blue-500">Portfolio 3 Columns</li>
                    <li className="hover:text-blue-500">Portfolio 4 Columns</li>
                    <li className="hover:text-blue-500">Portfolio With Lookbook</li>
                    <li className="hover:text-blue-500">Portfolio With Shop</li>
                    <li className="hover:text-blue-500">Portfolio With Instagram Shop</li>
                  </ul>
                </div>

                {/* Column 2: Header Layouts */}
                <div>
                  <h3 className="font-bold text-gray-900 uppercase text-[12px] tracking-widest border-b border-gray-100 pb-3 mb-4">Header Layouts</h3>
                  <ul className="space-y-4 text-[14px] text-gray-500 tracking-[0.1em]">
                    <li className="hover:text-blue-500">Header inline</li>
                    <li className="hover:text-blue-500">Header logo center</li>
                    <li className="hover:text-blue-500">Header logo left, search form</li>
                    <li className="hover:text-blue-500">Header menu split</li>
                    <li className="hover:text-blue-500">Header transparent</li>
                    <li className="flex items-center gap-2 hover:text-blue-500">
                      Header sidebar <span className="bg-green-600 text-white text-[9px] px-1.5 py-0.5 rounded font-bold">Coming...</span>
                    </li>
                    <li className="flex items-center gap-2 hover:text-blue-500">
                      Header sidebar with search form <span className="bg-green-600 text-white text-[9px] px-1.5 py-0.5 rounded font-bold">Coming...</span>
                    </li>
                    <li className="hover:text-blue-500">Header with categories menu</li>
                    <li className="hover:text-blue-500">Header menu in bottom</li>
                  </ul>
                </div>

                {/* Column 3: Features */}
                <div>
                  <h3 className="font-bold text-gray-900 uppercase text-[12px] tracking-widest border-b border-gray-100 pb-3 mb-4">Features</h3>
                  <ul className="space-y-4 text-[14px] text-gray-500 tracking-[0.1em]">
                    <li className="flex items-center gap-2 hover:text-blue-500">
                      Storefront filtering <span className="bg-red-500 text-white text-[9px] px-1.5 py-0.5 rounded font-bold">Hot</span>
                    </li>
                    <li className="flex items-center gap-2 hover:text-blue-500">
                      Catalog mode <span className="bg-cyan-400 text-white text-[9px] px-1.5 py-0.5 rounded font-bold">New</span>
                    </li>
                    <li className="hover:text-blue-500">Cookies law info</li>
                    <li className="hover:text-blue-500">Age verification</li>
                    <li className="hover:text-blue-500">Footer sticky</li>
                    <li className="flex items-center gap-2 hover:text-blue-500">
                      Compare <span className="bg-cyan-400 text-white text-[9px] px-1.5 py-0.5 rounded font-bold">New</span>
                    </li>
                    <li className="hover:text-blue-500">Popup Newsletter</li>
                    <li className="hover:text-blue-500">Frequently Bought Together</li>
                    <li className="hover:text-blue-500">Variant Images Grouped</li>
                  </ul>
                </div>

                {/* Column 4: Other Pages */}
                <div>
                  <h3 className="font-bold text-gray-900 uppercase text-[12px] tracking-widest border-b border-gray-100 pb-3 mb-4">Other Pages</h3>
                  <ul className="space-y-4 text-[14px] text-gray-500 tracking-[0.1em]">
                    <li className="hover:text-blue-500">Contact us</li>
                    <li className="hover:text-blue-500">About us</li>
                    <li className="flex items-center gap-2 hover:text-blue-500">
                      Store locator <span className="bg-red-500 text-white text-[9px] px-1.5 py-0.5 rounded font-bold">Hot</span>
                    </li>
                    <li className="hover:text-blue-500">FAQs</li>
                    <li className="hover:text-blue-500">FAQs 2</li>
                    <li className="hover:text-blue-500">Brands</li>
                    <li className="hover:text-blue-500">404</li>
                    <li className="hover:text-blue-500">Time line</li>
                  </ul>
                </div>
              </div>
            </div>
          </li>

          {/* Lookbook Nav item */}
          <li className="group static text-gray-600 hover:text-blue-500 cursor-pointer py-4">
            <span className="flex items-center gap-1">
              LookBook <ChevronDown size={14} className="mt-0.5" />
            </span>

            {/* Desktop Mega Menu Container */}
            <div className="invisible group-hover:visible opacity-0 group-hover:opacity-100 absolute right-[36%] top-full w-[16%] bg-white shadow-xl border-t border-gray-100 transition-all duration-500 z-50 py-5 px-4">
              <div>
                <div className="grid grid-cols-1 gap-x-2 gap-y-3 p-1">
                  <a
                    href="#"
                    className="text-gray-600 font-medium hover:text-blue-500 text-left tracking-[0.1em]"
                  >
                    LookBook Slider
                  </a>
                  <a
                    href="#"
                    className="text-gray-600 font-medium hover:text-blue-500 text-left tracking-[0.1em]"
                  >
                    LookBook Section
                  </a>
                  <a
                    href="#"
                    className="text-gray-600 font-medium hover:text-blue-500 text-left tracking-[0.1em]"
                  >
                    LookBook instagram
                  </a>
                  <a
                    href="#"
                    className="text-gray-600 font-medium hover:text-blue-500 text-left tracking-[0.1em]"
                  >
                    LookBook in portfolio
                  </a>
                  <a
                    href="#"
                    className="text-gray-600 font-medium hover:text-blue-500 text-left tracking-[0.1em]"
                  >
                    LookBook in Page
                  </a>
                </div>
              </div>
            </div>
          </li>

        {/* BLOG MEGA MENU - MATCHING image_0ab181.jpg */}
          <li className="group static text-cyan-500 hover:text-blue-500 cursor-pointer py-4">
            Blog
            <div className="invisible group-hover:visible opacity-0 group-hover:opacity-100 absolute left-0 top-full w-full bg-white shadow-xl border-t border-gray-100 transition-all duration-500 z-50 py-10 px-8">
              <div className="max-w-7xl mx-auto grid grid-cols-12 gap-10 text-left">
                
                {/* Column 1: Blog Layout List (Span 3) */}
                <div className="col-span-3">
                  <h3 className="font-bold text-gray-900 uppercase text-[12px] tracking-widest border-b border-gray-100 pb-3 mb-4">Blog Layout</h3>
                  <ul className="space-y-4 text-[14px] text-gray-500 tracking-[0.1em]">
                    <li className="hover:text-blue-500">Blog grid layout</li>
                    <li className="hover:text-blue-500">Masonry layout</li>
                    <li className="hover:text-blue-500">Left sidebar</li>
                    <li className="hover:text-blue-500">Right sidebar</li>
                    <li className="hover:text-blue-500">Sidebar drawer</li>
                    <li className="hover:text-blue-500">Single Post</li>
                    <li className="hover:text-blue-500">Single Post with Instagram Shop</li>
                    <li className="hover:text-blue-500">Single Post with Product Listing</li>
                    <li className="hover:text-blue-500">Single Post with Lookbook</li>
                    <li className="hover:text-blue-500">Single Post with Categories</li>
                  </ul>
                </div>

                {/* Featured Blog 1 (Span 4.5) */}
                <div className="col-span-4 lg:col-span-4">
                  <div className="overflow-hidden rounded shadow-sm mb-4">
                    <img 
                      src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=800&auto=format&fit=crop" 
                      alt="Blog Post 1" 
                      className="w-full h-64 object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <p className="text-gray-400 text-[13px] mb-1">Fashion, Life Style</p>
                  <h4 className="text-gray-900 font-semibold text-[16px] mb-1 hover:text-blue-500 transition-colors">
                    Spring – Summer Trending 2025
                  </h4>
                  <p className="text-gray-400 text-[13px]">
                    By <span className="text-gray-600">admin</span> on <span className="text-gray-600">July 16, 2025</span>
                  </p>
                </div>

                {/* Featured Blog 2 (Span 4.5) */}
                <div className="col-span-4 lg:col-span-4">
                  <div className="overflow-hidden rounded shadow-sm mb-4">
                    <img 
                      src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=800&auto=format&fit=crop" 
                      alt="Blog Post 2" 
                      className="w-full h-64 object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <p className="text-gray-400 text-[13px] mb-1">Tech, Fashion, Life Style</p>
                  <h4 className="text-gray-900 font-semibold text-[16px] mb-1 hover:text-blue-500 transition-colors">
                    The Easiest Way to Break Out on Top
                  </h4>
                  <p className="text-gray-400 text-[13px]">
                    By <span className="text-gray-600">admin</span> on <span className="text-gray-600">July 16, 2025</span>
                  </p>
                </div>

              </div>
            </div>
          </li>


          <li className="text-gray-600 hover:text-blue-500 cursor-pointer py-4">
            Buy Theme
          </li>
        </ul>

        {/* Right Icons: Responsive spacing applied */}
        <div className="flex items-center gap-3 md:gap-5">
          <Search
            className="cursor-pointer w-5 h-5 md:w-6 md:h-6 transition-transform duration-200 ease-in-out hover:text-blue-500 hover:scale-105"
            onClick={() => setIsSearchOpen(!isSearchOpen)}
          />
          <User className="cursor-pointer w-5 h-5 md:w-6 md:h-6 hidden sm:block transition-transform duration-200 ease-in-out hover:text-blue-500 hover:scale-105" />

          <div className="relative hidden sm:block">
            <Heart className="cursor-pointer w-5 h-5 md:w-6 md:h-6 transition-transform duration-200 ease-in-out hover:text-blue-500 hover:scale-105" />
            <span className="absolute -top-2.5 -right-2.5 bg-black text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
              0
            </span>
          </div>

          <div className="relative">
            <ShoppingCart className="cursor-pointer w-5 h-5 md:w-6 md:h-6 transition-transform duration-200 ease-in-out hover:text-blue-500 hover:scale-105" />
            <span className="absolute -top-2.5 -right-2.5 bg-black text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
              0
            </span>
          </div>
        </div>
      </nav>

      {/* Mobile & Tablet Drawer Slide-out Menu Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 z-50 transition-opacity duration-300 ${isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
      >
        <div
          className={`fixed top-0 left-0 h-full w-80 max-w-[85vw] bg-white shadow-2xl flex flex-col transition-transform duration-300 transform ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"}`}
        >
          {/* Drawer Header */}
          <div className="p-4 border-b flex justify-between items-center">
            <span className="text-xl font-semibold tracking-wide">Menu</span>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-gray-500 hover:text-black"
            >
              <X size={22} />
            </button>
          </div>

          {/* Drawer Content Layout */}
          <div className="flex-1 overflow-y-auto p-4">
            <ul className="flex flex-col gap-4 text-base font-medium text-gray-800">
              {/* Accordion List Item: Home Menu */}
              <li>
                <button
                  className="w-full flex justify-between items-center py-2 border-b border-gray-100"
                  onClick={() => setIsMobileHomeOpen(!isMobileHomeOpen)}
                >
                  <span>Home</span>
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-300 ${isMobileHomeOpen ? "rotate-180" : ""}`}
                  />
                </button>

                <div
                  className={`grid transition-all duration-300 overflow-hidden ${isMobileHomeOpen ? "grid-rows-[1fr] mt-3" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden">
                    <div className="grid grid-cols-2 gap-3 max-h-[40vh] overflow-y-auto p-1 border-l border-gray-200 pl-3">
                      {homeDemos.map((demo, index) => (
                        <div
                          key={index}
                          className="relative rounded border border-gray-200 overflow-hidden aspect-[4/5]"
                        >
                          <img
                            src={demo.image}
                            alt={demo.name}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute bottom-0 left-0 w-full bg-white/95 text-center py-1 px-0.5 border-t border-gray-100">
                            <span className="text-[10px] font-medium text-gray-700 block truncate">
                              {demo.name}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </li>

              <li className="py-2 border-b border-gray-100 flex justify-between items-center">
                <span>Shop</span>
                <span className="bg-cyan-400 text-white text-[9px] px-1.5 py-0.5 rounded-full uppercase font-bold">
                  New
                </span>
              </li>
              <li className="py-2 border-b border-gray-100">Products</li>
              <li className="py-2 border-b border-gray-100 flex justify-between items-center">
                <span>Sale</span>
                <span className="bg-orange-500 text-white text-[9px] px-1.5 py-0.5 rounded-full uppercase font-bold">
                  Sale
                </span>
              </li>
              <li className="py-2 border-b border-gray-100">Pages</li>
              <li className="py-2 border-b border-gray-100">Lookbook</li>
              <li className="py-2 border-b border-gray-100">Blog</li>
              <li className="py-2 border-b border-gray-100 text-blue-500">
                Buy Theme
              </li>
            </ul>
          </div>
        </div>
      </div>


      {/* Fixed Mobile Bottom menu */}
      <div className="lg:hidden fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 z-50 py-2 shadow-[0_-2px_10px_rgba(0,0,0,0.05)]">
        <div className="flex justify-around items-center">
          {/* Shop */}
          <button
            className="flex flex-col items-center gap-1 group"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            < LayoutGrid
              size={20}
              className="text-gray-700 group-hover:text-blue-500"
            />
            <span className="text-[11px] font-semibold text-gray-800">
              Shop
            </span>
          </button>

          {/* Wishlist */}
          <div className="flex flex-col items-center gap-1 relative group cursor-pointer">
            <div className="relative">
              <Heart
                size={20}
                className="text-gray-700 group-hover:text-blue-500"
              />
              <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                0
              </span>
            </div>
            <span className="text-[11px] font-semibold text-gray-800">
              Wishlist
            </span>
          </div>

          {/* Cart */}
          <div className="flex flex-col items-center gap-1 relative group cursor-pointer">
            <div className="relative">
              <ShoppingCart
                size={20}
                className="text-gray-700 group-hover:text-blue-500"
              />
              <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                0
              </span>
            </div>
            <span className="text-[11px] font-semibold text-gray-800">
              Cart
            </span>
          </div>

          {/* Account */}
          <div className="flex flex-col items-center gap-1 group cursor-pointer">
            <User
              size={20}
              className="text-gray-700 group-hover:text-blue-500"
            />
            <span className="text-[11px] font-semibold text-gray-800">
              Account
            </span>
          </div>

          {/* Search */}
          <button
            className="flex flex-col items-center gap-1 group"
            onClick={() => {
              setIsSearchOpen(!isSearchOpen);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <Search
              size={20}
              className="text-gray-700 group-hover:text-blue-500"
            />
            <span className="text-[11px] font-semibold text-gray-800">
              Search
            </span>
          </button>
        </div>
      </div>
    </>
  );
}

export default Navbar;
