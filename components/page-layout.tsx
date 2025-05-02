"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Sun, Moon } from "lucide-react"
import MainNavigation from "./main-navigation"

interface PageLayoutProps {
  children: React.ReactNode
  title: string
  section: string
  count?: number
  buttonText?: string
  onButtonClick?: () => void
  additionalHeaderContent?: React.ReactNode
}

export default function PageLayout({
  children,
  title,
  section,
  count,
  buttonText,
  onButtonClick,
  additionalHeaderContent,
}: PageLayoutProps) {
  const [darkMode, setDarkMode] = useState(false)
  const [submenuOpen, setSubmenuOpen] = useState(true)

  // Initialize dark mode from localStorage if available
  useEffect(() => {
    const savedDarkMode = localStorage.getItem("darkMode") === "true"
    setDarkMode(savedDarkMode)
    if (savedDarkMode) {
      document.documentElement.classList.add("dark")
    }
  }, [])

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode
    setDarkMode(newDarkMode)
    if (newDarkMode) {
      document.documentElement.classList.add("dark")
      localStorage.setItem("darkMode", "true")
    } else {
      document.documentElement.classList.remove("dark")
      localStorage.setItem("darkMode", "false")
    }
  }

  const handleToggleSubmenu = (isOpen: boolean) => {
    setSubmenuOpen(isOpen)
  }

  // Format title to Title Case instead of ALL CAPS
  const formatTitle = (text: string) => {
    return text
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(" ")
  }

  // Calculate the left margin based on whether the submenu is open
  const leftMargin =
    section === "sales" ||
    [
      "overview",
      "quotes",
      "invoices",
      "payments",
      "products",
      "checkout-forms",
      "promo-codes",
      "sales-settings",
      "pipelines",
    ].includes(section)
      ? submenuOpen
        ? "ml-[352px]"
        : "ml-[100px]"
      : "ml-[100px]"

  return (
    <div className={`min-h-screen ${darkMode ? "dark" : ""} font-poppins bg-white dark:bg-[#1E1E1E]`}>
      {/* Main Navigation */}
      <MainNavigation currentSection={section} onToggleSubmenu={handleToggleSubmenu} />

      {/* Main content */}
      <div className={`${leftMargin} transition-all duration-300 min-h-screen relative z-10`}>
        <main className="bg-white dark:bg-[#1E1E1E] rounded-tl-3xl overflow-hidden">
          {/* Header - Fixed at the top */}
          <div className="sticky top-0 z-20 bg-white dark:bg-[#1E1E1E] flex justify-between items-center p-6 pl-6 border-b border-gray-200 dark:border-gray-700">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 font-poppins">{formatTitle(title)}</h1>
            <div className="flex items-center">
              {additionalHeaderContent}
              {buttonText && (
                <button
                  onClick={onButtonClick}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
                >
                  {buttonText}
                </button>
              )}
            </div>
          </div>

          {/* Search and filter - Also fixed below the header */}
          <div className="sticky top-[76px] z-20 bg-white dark:bg-[#1E1E1E] p-6 pl-6 border-b border-gray-200 dark:border-gray-700 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center">
              <div className="relative flex-1 md:w-64">
                <input
                  type="text"
                  placeholder={`Search ${title.toLowerCase()}`}
                  className="w-full border border-gray-300 dark:border-gray-600 rounded-md px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-gray-200"
                />
              </div>
              {count !== undefined && (
                <span className="ml-3 text-sm text-gray-500 dark:text-gray-400">
                  {count} {title.toLowerCase()}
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
              <button
                onClick={toggleDarkMode}
                className="ml-4 p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-400"
              >
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
            </div>
          </div>

          {/* Page content - Scrollable */}
          <div className="p-6 pl-6 bg-white dark:bg-[#1E1E1E]">{children}</div>
        </main>
      </div>
    </div>
  )
}
