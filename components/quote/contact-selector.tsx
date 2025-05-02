"use client"

import { useState, useEffect, useRef } from "react"
import { Search, User, Plus, Phone, Mail } from "lucide-react"
import { type Contact, contacts } from "@/data/contacts"

interface ContactSelectorProps {
  selectedContact: Contact | null
  onSelectContact: (contact: Contact) => void
  onClose: () => void
}

export default function ContactSelector({ selectedContact, onSelectContact, onClose }: ContactSelectorProps) {
  const [searchTerm, setSearchTerm] = useState("")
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

  const filteredContacts = contacts.filter(
    (contact) =>
      contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (contact.company && contact.company.toLowerCase().includes(searchTerm.toLowerCase())) ||
      contact.phone.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div
      ref={dropdownRef}
      className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 w-80"
    >
      <div className="p-3 border-b border-gray-200">
        <div className="relative">
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
            <Search size={16} />
          </div>
          <input
            ref={searchInputRef}
            type="text"
            placeholder="Search contacts..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full border border-gray-300 rounded-md py-2 pl-10 pr-3 text-sm"
          />
        </div>
      </div>

      <div className="max-h-60 overflow-y-auto">
        {filteredContacts.length === 0 ? (
          <div className="text-center py-4 text-gray-500 text-sm">
            <div className="mb-2">No contacts found</div>
            <button className="inline-flex items-center text-blue-600 hover:text-blue-700 text-sm">
              <Plus size={14} className="mr-1" />
              Create new contact
            </button>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {filteredContacts.map((contact) => (
              <div
                key={contact.id}
                className="py-2 px-3 hover:bg-gray-50 cursor-pointer"
                onClick={() => onSelectContact(contact)}
              >
                <div className="flex items-start">
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mr-2 flex-shrink-0">
                    <User size={16} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-gray-800 truncate">{contact.name}</div>
                    {contact.company && <div className="text-xs text-gray-600 truncate">{contact.company}</div>}
                    <div className="flex items-center mt-1 text-xs text-gray-500">
                      <Mail size={10} className="mr-1 flex-shrink-0" />
                      <span className="truncate">{contact.email}</span>
                    </div>
                    <div className="flex items-center mt-1 text-xs text-gray-500">
                      <Phone size={10} className="mr-1 flex-shrink-0" />
                      <span className="truncate">{contact.phone}</span>
                    </div>
                  </div>
                  {selectedContact?.id === contact.id && (
                    <div className="bg-blue-500 text-white rounded-full p-1 flex-shrink-0">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M20 6L9 17L4 12"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="p-2 border-t border-gray-200">
        <button className="w-full flex items-center justify-center py-2 text-blue-600 hover:bg-blue-50 rounded-md text-sm">
          <Plus size={14} className="mr-1" />
          Create new contact
        </button>
      </div>
    </div>
  )
}
