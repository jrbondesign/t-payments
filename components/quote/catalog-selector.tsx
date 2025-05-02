"use client"

import { useState, useEffect, useRef } from "react"
import { Search, Tag, Clock, Package, Repeat } from "lucide-react"
import { type CatalogItem, catalogItems, type ItemType } from "@/data/catalog-items"

interface CatalogSelectorProps {
  onSelectItem: (item: CatalogItem) => void
  onClose: () => void
}

export default function CatalogSelector({ onSelectItem, onClose }: CatalogSelectorProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedType, setSelectedType] = useState<ItemType | "all">("all")
  const searchInputRef = useRef<HTMLInputElement>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Focus the search input when the component mounts
    if (searchInputRef.current) {
      searchInputRef.current.focus()
    }

    // Add click outside handler
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        onClose()
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [onClose])

  const filteredItems = catalogItems.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = selectedType === "all" || item.type === selectedType
    return matchesSearch && matchesType
  })

  const getTypeIcon = (type: ItemType) => {
    switch (type) {
      case "product":
        return <Package size={14} className="mr-2 text-blue-500" />
      case "service":
        return <Clock size={14} className="mr-2 text-green-500" />
      case "subscription":
        return <Repeat size={14} className="mr-2 text-purple-500" />
    }
  }

  return (
    <div ref={dropdownRef} className="bg-white border border-gray-200 rounded-lg shadow-lg z-50 w-96">
      <div className="p-3 border-b border-gray-200">
        <div className="relative">
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
            <Search size={16} />
          </div>
          <input
            ref={searchInputRef}
            type="text"
            placeholder="Search items..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full border border-gray-300 rounded-md py-2 pl-10 pr-3 text-sm"
          />
        </div>
      </div>

      <div className="p-2 border-b border-gray-200">
        <div className="flex space-x-2">
          <button
            className={`px-3 py-1 rounded-md text-xs ${
              selectedType === "all" ? "bg-blue-100 text-blue-700" : "bg-gray-100 text-gray-700"
            }`}
            onClick={() => setSelectedType("all")}
          >
            All
          </button>
          <button
            className={`px-3 py-1 rounded-md text-xs ${
              selectedType === "product" ? "bg-blue-100 text-blue-700" : "bg-gray-100 text-gray-700"
            }`}
            onClick={() => setSelectedType("product")}
          >
            Products
          </button>
          <button
            className={`px-3 py-1 rounded-md text-xs ${
              selectedType === "service" ? "bg-blue-100 text-blue-700" : "bg-gray-100 text-gray-700"
            }`}
            onClick={() => setSelectedType("service")}
          >
            Services
          </button>
          <button
            className={`px-3 py-1 rounded-md text-xs ${
              selectedType === "subscription" ? "bg-blue-100 text-blue-700" : "bg-gray-100 text-gray-700"
            }`}
            onClick={() => setSelectedType("subscription")}
          >
            Subscriptions
          </button>
        </div>
      </div>

      <div className="max-h-60 overflow-y-auto">
        {filteredItems.length === 0 ? (
          <div className="text-center py-4 text-gray-500 text-sm">No items found. Try a different search term.</div>
        ) : (
          <div className="divide-y divide-gray-200">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="py-2 px-3 hover:bg-gray-50 cursor-pointer flex justify-between items-start"
                onClick={() => onSelectItem(item)}
              >
                <div className="flex-1 min-w-0 mr-2">
                  <div className="flex items-center">
                    {getTypeIcon(item.type)}
                    <span className="font-medium text-gray-800 truncate">{item.name}</span>
                  </div>
                  <div className="text-xs text-gray-600 mt-1 truncate">{item.description}</div>
                  <div className="flex items-center text-xs text-gray-500 mt-1">
                    {item.type === "subscription" && (
                      <span className="flex items-center mr-3">
                        <Repeat size={10} className="mr-1" />
                        Billed {item.billingCycle}
                      </span>
                    )}
                    {item.type === "product" && item.sku && (
                      <span className="flex items-center mr-3">
                        <Tag size={10} className="mr-1" />
                        SKU: {item.sku}
                      </span>
                    )}
                  </div>
                </div>
                <div className="font-medium text-gray-800 whitespace-nowrap">${item.price.toFixed(2)}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
