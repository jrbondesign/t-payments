"use client"

import { useState, useRef, useEffect } from "react"
import { MoreHorizontal, Copy, Printer, Trash2, CreditCard } from "lucide-react"

interface MoreActionsDropdownProps {
  onCopyQuote: () => void
  onPrintQuote: () => void
  onDeleteQuote: () => void
  onAddPayment: () => void
}

export default function MoreActionsDropdown({
  onCopyQuote,
  onPrintQuote,
  onDeleteQuote,
  onAddPayment,
}: MoreActionsDropdownProps) {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 rounded-md hover:bg-gray-100 text-gray-600"
        aria-label="More actions"
      >
        <MoreHorizontal size={20} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-1 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-10">
          <div className="py-1">
            <button
              onClick={() => {
                onAddPayment()
                setIsOpen(false)
              }}
              className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center"
            >
              <CreditCard size={16} className="mr-2" />
              Add a payment
            </button>
            <button
              onClick={() => {
                onCopyQuote()
                setIsOpen(false)
              }}
              className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center"
            >
              <Copy size={16} className="mr-2" />
              Copy quote link
            </button>
            <button
              onClick={() => {
                onPrintQuote()
                setIsOpen(false)
              }}
              className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center"
            >
              <Printer size={16} className="mr-2" />
              Print quote
            </button>
            <div className="border-t border-gray-200 my-1"></div>
            <button
              onClick={() => {
                onDeleteQuote()
                setIsOpen(false)
              }}
              className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100 flex items-center"
            >
              <Trash2 size={16} className="mr-2" />
              Delete
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
