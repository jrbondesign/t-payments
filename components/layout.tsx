"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { Menu, X, Sun, Moon } from "lucide-react"

interface LayoutProps {
  children: React.ReactNode
  title: string
  count?: number
  buttonText?: string
}

export default function Layout({ children, title, count, buttonText }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(false)

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen)
  }

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
    if (darkMode) {
      document.documentElement.classList.remove("dark")
    } else {
      document.documentElement.classList.add("dark")
    }
  }

  return (
    <div className={`flex min-h-screen ${darkMode ? "dark" : ""}`}>
      {/* Mobile sidebar toggle */}
      <button
        className="md:hidden fixed top-4 left-4 z-50 p-2 rounded-md bg-gray-800 text-white"
        onClick={toggleSidebar}
        aria-label="Toggle sidebar"
        aria-expanded={sidebarOpen}
      >
        {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed md:static inset-y-0 left-0 z-40 w-64 bg-gray-900 text-gray-300 transform transition-transform duration-300 ease-in-out ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center p-4">
            <div className="text-orange-500 text-3xl font-bold">t</div>
            <h1 className="ml-2 text-xl font-bold text-white">Thryv 2.0</h1>
          </div>

          {/* Add button */}
          <div className="px-4 mb-4">
            <button className="w-full bg-orange-500 hover:bg-orange-600 text-white rounded-full p-2 flex items-center justify-center">
              <span className="text-2xl">+</span>
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto">
            <ul className="space-y-1 px-2">
              <li>
                <Link
                  href="/overview"
                  className={`flex items-center py-2 px-4 rounded-md hover:bg-gray-700 ${title === "Sales overview" ? "bg-gray-700" : ""}`}
                >
                  <span className="mr-3">🏠</span>
                  <span>Overview</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/quotes"
                  className={`flex items-center py-2 px-4 rounded-md hover:bg-gray-700 ${title === "Quotes" ? "bg-gray-700" : ""}`}
                >
                  <span className="mr-3">📜</span>
                  <span>Quotes</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/invoices"
                  className={`flex items-center py-2 px-4 rounded-md hover:bg-gray-700 ${title === "Invoices" ? "bg-gray-700" : ""}`}
                >
                  <span className="mr-3">📄</span>
                  <span>Invoices</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/payments"
                  className={`flex items-center py-2 px-4 rounded-md hover:bg-gray-700 ${title === "Payments" ? "bg-gray-700" : ""}`}
                >
                  <span className="mr-3">💳</span>
                  <span>Payments</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className={`flex items-center py-2 px-4 rounded-md hover:bg-gray-700 ${title === "Products" ? "bg-gray-700" : ""}`}
                >
                  <span className="mr-3">📦</span>
                  <span>Products</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/checkout-forms"
                  className={`flex items-center py-2 px-4 rounded-md hover:bg-gray-700 ${title === "Checkout forms" ? "bg-gray-700" : ""}`}
                >
                  <span className="mr-3">📋</span>
                  <span>Checkout forms</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/promo-codes"
                  className={`flex items-center py-2 px-4 rounded-md hover:bg-gray-700 ${title === "Promo codes" ? "bg-gray-700" : ""}`}
                >
                  <span className="mr-3">🎟️</span>
                  <span>Promo codes</span>
                </Link>
              </li>
            </ul>

            {/* Related shortcuts */}
            <div className="mt-6 px-4">
              <h3 className="text-xs uppercase text-gray-400 font-medium mb-2">Related shortcuts</h3>
              <ul className="space-y-1">
                <li>
                  <Link
                    href="/sales-settings"
                    className={`flex items-center py-2 px-4 rounded-md hover:bg-gray-700 ${title === "Sales settings" ? "bg-gray-700" : ""}`}
                  >
                    <span className="mr-3">⚙️</span>
                    <span>Sales settings</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/pipelines"
                    className={`flex items-center py-2 px-4 rounded-md hover:bg-gray-700 ${title === "Pipelines" ? "bg-gray-700" : ""}`}
                  >
                    <span className="mr-3">📈</span>
                    <span>Pipelines</span>
                  </Link>
                </li>
              </ul>
            </div>
          </nav>

          {/* User profile */}
          <div className="p-4 border-t border-gray-800">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center text-white text-2xl">
                +
              </div>
              <div className="ml-3">
                <div className="flex items-center">
                  <div className="w-6 h-6 rounded-full bg-gray-700 flex items-center justify-center mr-2">
                    <span className="text-xs text-white">9+</span>
                  </div>
                  <span className="text-sm">Comms</span>
                </div>
                <div className="flex items-center mt-1">
                  <div className="w-6 h-6 rounded-full bg-red-500 flex items-center justify-center mr-2">
                    <span className="text-xs text-white">3</span>
                  </div>
                  <span className="text-sm">Chat</span>
                </div>
              </div>
            </div>
            <button
              onClick={toggleDarkMode}
              className="mt-4 w-full flex items-center justify-center p-2 rounded-md hover:bg-gray-700 text-gray-300 hover:text-white"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              <span className="ml-2">{darkMode ? "Light Mode" : "Dark Mode"}</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        <main className="flex-1 bg-white dark:bg-gray-800 rounded-tl-3xl overflow-hidden">
          {/* Header */}
          <div className="flex justify-between items-center p-6 border-b border-gray-200 dark:border-gray-700">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">{title.toUpperCase()}</h1>
            {buttonText && (
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-300">
                {buttonText}
              </button>
            )}
          </div>

          {/* Search and filter */}
          <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center">
              <div className="relative flex-1 md:w-64">
                <input
                  type="text"
                  placeholder={`Search ${title.toLowerCase()}`}
                  className="w-full border border-gray-300 dark:border-gray-600 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-gray-200"
                />
              </div>
              {count !== undefined && (
                <span className="ml-3 text-sm text-gray-500 dark:text-gray-400">
                  {count} {title}
                </span>
              )}
            </div>
            <div className="flex items-center">
              <button className="flex items-center text-gray-500 dark:text-gray-400 text-sm">
                <span>Filter</span>
                <svg
                  className="ml-1 w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </button>
            </div>
          </div>

          {/* Page content */}
          <div className="p-6">{children}</div>

          {/* Footer */}
          <footer className="bg-gray-100 dark:bg-gray-900 p-4 text-center text-gray-600 dark:text-gray-400 text-sm">
            <p>© 2025 Thryv 2.0 - All Rights Reserved</p>
            <a href="#" className="text-blue-600 hover:underline">
              Privacy Policy
            </a>
          </footer>
        </main>
      </div>
    </div>
  )
}
