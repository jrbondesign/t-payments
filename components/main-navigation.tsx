"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Search,
  Home,
  Users,
  MessageSquare,
  Calendar,
  BarChart2,
  DollarSign,
  Megaphone,
  Zap,
  Building2,
  ChevronLeft,
  ChevronRight,
  Plus,
} from "lucide-react"

interface MainNavigationProps {
  currentSection: string
  onToggleSubmenu: (isOpen: boolean) => void
}

export default function MainNavigation({ currentSection, onToggleSubmenu }: MainNavigationProps) {
  const [salesSubmenuOpen, setSalesSubmenuOpen] = useState(true)

  const toggleSalesSubmenu = () => {
    const newState = !salesSubmenuOpen
    setSalesSubmenuOpen(newState)
    onToggleSubmenu(newState)
  }

  // Check if the current section is part of the sales submenu
  const isSalesSection = [
    "sales",
    "overview",
    "quotes",
    "invoices",
    "payments",
    "products",
    "checkout-forms",
    "promo-codes",
    "sales-settings",
    "pipelines",
  ].includes(currentSection)

  return (
    <div className="fixed top-0 left-0 h-screen flex z-40">
      {/* Main navigation panel */}
      <div className="w-[100px] h-screen bg-[#151B22] flex flex-col items-center z-30 relative">
        {/* Thryv logo */}
        <div className="flex w-[100px] h-[82px] justify-center items-center">
          <svg width="15" height="35" viewBox="0 0 15 35" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M0.458684 0H6.16596V8.38846H14.615V13.0901H6.18992V14.2591C6.18992 17.1222 6.11962 19.9887 6.21868 22.8518C6.26981 24.332 6.34491 25.8366 6.9233 27.2665C7.65189 29.0678 9.0164 29.8476 10.8091 30.1508C11.862 30.3275 12.9118 30.287 13.9647 30.2902C14.2589 30.2901 14.5469 30.3763 14.794 30.5383V35C13.0156 34.9189 11.2389 35.1054 9.443 34.8914C8.17916 34.7406 6.9265 34.6466 5.71218 34.2072C2.56775 33.0723 0.982756 30.8674 0.599289 27.6459C0.209431 24.3191 0.469869 20.9744 0.439511 17.6378C0.394773 11.8888 0.426728 6.13976 0.428325 0.389107C0.437912 0.280481 0.449097 0.175097 0.458684 0Z"
              fill="#FA6000"
            />
          </svg>
        </div>

        {/* Main navigation items */}
        <div className="flex flex-col items-center flex-1 w-full overflow-y-auto scrollbar-hide">
          <Link
            href="#"
            className="w-full h-[60px] flex flex-col items-center justify-center text-gray-300 hover:text-white hover:bg-[#26323D]"
          >
            <Search size={24} />
            <span className="text-[11px] mt-1 font-medium">Search</span>
          </Link>

          <Link
            href="#"
            className="w-full h-[60px] flex flex-col items-center justify-center text-gray-300 hover:text-white hover:bg-[#26323D]"
          >
            <Home size={24} />
            <span className="text-[11px] mt-1 font-medium">Home</span>
          </Link>

          <Link
            href="#"
            className="w-full h-[60px] flex flex-col items-center justify-center text-gray-300 hover:text-white hover:bg-[#26323D]"
          >
            <Users size={24} />
            <span className="text-[11px] mt-1 font-medium">Contacts</span>
          </Link>

          <Link
            href="#"
            className="w-full h-[60px] flex flex-col items-center justify-center text-gray-300 hover:text-white hover:bg-[#26323D] relative"
          >
            <div className="relative">
              <MessageSquare size={24} />
              <div className="absolute -top-2 -right-2 bg-red-500 text-white text-[12px] font-bold px-1 min-w-[24px] h-[20px] flex items-center justify-center rounded-sm">
                9+
              </div>
            </div>
            <span className="text-[11px] mt-1 font-medium">Comms</span>
          </Link>

          <Link
            href="#"
            className="w-full h-[60px] flex flex-col items-center justify-center text-gray-300 hover:text-white hover:bg-[#26323D] relative"
          >
            <div className="relative">
              <Calendar size={24} />
              <div className="absolute -top-2 -right-2 bg-red-500 text-white text-[12px] font-bold px-1 min-w-[24px] h-[20px] flex items-center justify-center rounded-sm">
                3
              </div>
            </div>
            <span className="text-[11px] mt-1 font-medium">My day</span>
          </Link>

          <Link
            href="#"
            className="w-full h-[60px] flex flex-col items-center justify-center text-gray-300 hover:text-white hover:bg-[#26323D]"
          >
            <BarChart2 size={24} />
            <span className="text-[11px] mt-1 font-medium">Pipelines</span>
          </Link>

          <Link
            href="/overview"
            className={`w-full h-[60px] flex flex-col items-center justify-center relative ${
              isSalesSection
                ? "text-white bg-gray-800 before:absolute before:left-0 before:top-0 before:h-full before:w-1 before:bg-orange-500"
                : "text-gray-300 hover:text-white hover:bg-[#26323D]"
            }`}
          >
            <DollarSign size={24} />
            <span className="text-[11px] mt-1 font-medium">Sales</span>
          </Link>

          <Link
            href="#"
            className="w-full h-[60px] flex flex-col items-center justify-center text-gray-300 hover:text-white hover:bg-[#26323D]"
          >
            <Megaphone size={24} />
            <span className="text-[11px] mt-1 font-medium">Marketing</span>
          </Link>

          <Link
            href="#"
            className="w-full h-[60px] flex flex-col items-center justify-center text-gray-300 hover:text-white hover:bg-[#26323D]"
          >
            <Zap size={24} />
            <span className="text-[11px] mt-1 font-medium">Automation</span>
          </Link>

          <Link
            href="#"
            className="w-full h-[60px] flex flex-col items-center justify-center text-gray-300 hover:text-white hover:bg-[#26323D]"
          >
            <Building2 size={24} />
            <span className="text-[11px] mt-1 font-medium">Workforce</span>
          </Link>
        </div>

        {/* User avatar */}
        <div className="mb-4 relative">
          <div className="w-[40px] h-[40px] rounded-full bg-orange-500 flex items-center justify-center overflow-hidden border-2 border-orange-500">
            <img src="/diverse-group-city.png" alt="User avatar" className="w-full h-full object-cover" />
          </div>
          <div className="absolute -top-2 -right-2 bg-red-500 text-white text-[12px] font-bold px-1 min-w-[24px] h-[20px] flex items-center justify-center rounded-sm">
            9+
          </div>
        </div>

        {/* Open icon - only visible when submenu is closed */}
        {isSalesSection && !salesSubmenuOpen && (
          <button
            onClick={toggleSalesSubmenu}
            className="absolute top-4 right-2 text-gray-300 hover:text-white"
            aria-label="Open sales menu"
          >
            <ChevronRight size={24} />
          </button>
        )}
      </div>

      {/* Sales submenu slide-out panel */}
      {isSalesSection && (
        <div
          className={`fixed top-0 left-[100px] bg-gray-800 w-[252px] h-screen transition-all duration-300 ${
            salesSubmenuOpen ? "translate-x-0" : "-translate-x-full"
          } z-20`}
        >
          <div className="flex items-center justify-between p-4 pl-8 mt-4">
            <h2 className="text-white text-[20px] font-normal">Sales</h2>
            <button
              onClick={toggleSalesSubmenu}
              className="text-gray-300 hover:text-white"
              aria-label="Collapse sales menu"
            >
              <ChevronLeft size={24} />
            </button>
          </div>

          <nav className="mt-2 h-[calc(100vh-80px)] overflow-y-auto scrollbar-hide">
            <ul className="space-y-1">
              <li>
                <Link
                  href="/overview"
                  className={`block h-[36px] w-[202px] mx-auto flex items-center px-4 py-[6px] text-[14px] font-normal gap-2 ${
                    currentSection === "overview" || currentSection === "sales"
                      ? "text-white bg-[#151B22] rounded-[10px]"
                      : "text-gray-300 hover:bg-[#26323D] hover:text-white hover:rounded-[10px]"
                  }`}
                >
                  Overview
                </Link>
              </li>
              <li>
                <Link
                  href="/quotes"
                  className={`block h-[36px] w-[202px] mx-auto flex items-center px-4 py-[6px] text-[14px] font-normal gap-2 ${
                    currentSection === "quotes"
                      ? "text-white bg-[#151B22] rounded-[10px]"
                      : "text-gray-300 hover:bg-[#26323D] hover:text-white hover:rounded-[10px]"
                  }`}
                >
                  Quotes
                </Link>
              </li>
              <li>
                <Link
                  href="/invoices"
                  className={`block h-[36px] w-[202px] mx-auto flex items-center px-4 py-[6px] text-[14px] font-normal gap-2 ${
                    currentSection === "invoices"
                      ? "text-white bg-[#151B22] rounded-[10px]"
                      : "text-gray-300 hover:bg-[#26323D] hover:text-white hover:rounded-[10px]"
                  }`}
                >
                  Invoices
                </Link>
              </li>
              <li>
                <Link
                  href="/payments"
                  className={`block h-[36px] w-[202px] mx-auto flex items-center px-4 py-[6px] text-[14px] font-normal gap-2 ${
                    currentSection === "payments"
                      ? "text-white bg-[#151B22] rounded-[10px]"
                      : "text-gray-300 hover:bg-[#26323D] hover:text-white hover:rounded-[10px]"
                  }`}
                >
                  Payments
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className={`block h-[36px] w-[202px] mx-auto flex items-center px-4 py-[6px] text-[14px] font-normal gap-2 ${
                    currentSection === "products"
                      ? "text-white bg-[#151B22] rounded-[10px]"
                      : "text-gray-300 hover:bg-[#26323D] hover:text-white hover:rounded-[10px]"
                  }`}
                >
                  Products
                </Link>
              </li>
              <li>
                <Link
                  href="/checkout-forms"
                  className={`block h-[36px] w-[202px] mx-auto flex items-center px-4 py-[6px] text-[14px] font-normal gap-2 ${
                    currentSection === "checkout-forms"
                      ? "text-white bg-[#151B22] rounded-[10px]"
                      : "text-gray-300 hover:bg-[#26323D] hover:text-white hover:rounded-[10px]"
                  }`}
                >
                  Checkout forms
                </Link>
              </li>
              <li>
                <Link
                  href="/promo-codes"
                  className={`block h-[36px] w-[202px] mx-auto flex items-center px-4 py-[6px] text-[14px] font-normal gap-2 ${
                    currentSection === "promo-codes"
                      ? "text-white bg-[#151B22] rounded-[10px]"
                      : "text-gray-300 hover:bg-[#26323D] hover:text-white hover:rounded-[10px]"
                  }`}
                >
                  Promo codes
                </Link>
              </li>
            </ul>

            <div className="mt-6 border-t border-gray-700 pt-4 px-6">
              <h3 className="text-xs uppercase text-gray-400 font-medium mb-2">Related shortcuts</h3>
              <ul className="space-y-1">
                <li>
                  <Link
                    href="/sales-settings"
                    className={`block h-[36px] w-[202px] mx-auto flex items-center px-4 py-[6px] text-[14px] font-normal gap-2 ${
                      currentSection === "sales-settings"
                        ? "text-white bg-[#151B22] rounded-[10px]"
                        : "text-gray-300 hover:bg-[#26323D] hover:text-white hover:rounded-[10px]"
                    }`}
                  >
                    Sales settings
                  </Link>
                </li>
                <li>
                  <Link
                    href="/pipelines"
                    className={`block h-[36px] w-[202px] mx-auto flex items-center px-4 py-[6px] text-[14px] font-normal gap-2 ${
                      currentSection === "pipelines"
                        ? "text-white bg-[#151B22] rounded-[10px]"
                        : "text-gray-300 hover:bg-[#26323D] hover:text-white hover:rounded-[10px]"
                    }`}
                  >
                    Pipelines
                  </Link>
                </li>
              </ul>
            </div>
          </nav>
        </div>
      )}

      {/* Global new item button - positioned to overlap the navigation and content area */}
      {isSalesSection && (
        <div className="fixed top-[48px] left-[80px] z-50">
          <button className="w-[40px] h-[40px] rounded-full bg-[#FA6000] hover:bg-orange-600 transition-colors flex items-center justify-center text-white cursor-pointer shadow-lg">
            <Plus size={24} />
          </button>
        </div>
      )}
    </div>
  )
}
