"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { createPortal } from "react-dom"
import {
  X,
  Plus,
  Paperclip,
  ChevronDown,
  Eye,
  Percent,
  DollarSign,
  Edit2,
  Calendar,
  CreditCard,
  Save,
} from "lucide-react"
import type { Contact } from "@/data/contacts"
import type { CatalogItem } from "@/data/catalog-items"
import CatalogSelector from "./quote/catalog-selector"
import QuotePreview from "./quote/quote-preview"
import SendQuoteModal from "./quote/send-quote-modal"
import ContactSelector from "./quote/contact-selector"
import DatePicker from "./quote/date-picker"
import SuccessAnimation from "./quote/success-animation"

interface CreateQuoteModalProps {
  isOpen: boolean
  onClose: () => void
  onQuoteCreated?: (quoteData: any) => void
  editQuote?: any
}

export default function CreateQuoteModal({ isOpen, onClose, onQuoteCreated, editQuote }: CreateQuoteModalProps) {
  const [mounted, setMounted] = useState(false)
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null)
  const [quoteTitle, setQuoteTitle] = useState("Untitled Quote")
  const [isEditingTitle, setIsEditingTitle] = useState(false)
  const [quoteNumber, setQuoteNumber] = useState(`60`)
  const [purchaseOrderNumber, setPurchaseOrderNumber] = useState("")
  const [expirationDate, setExpirationDate] = useState("")
  const [quoteDate, setQuoteDate] = useState(new Date())
  const [quoteDateString, setQuoteDateString] = useState("")
  const [showDatePicker, setShowDatePicker] = useState(false)
  const [notes, setNotes] = useState("")
  const [terms, setTerms] = useState("")
  const [showShippingAddress, setShowShippingAddress] = useState(false)
  const [lineItems, setLineItems] = useState<
    Array<{ item: CatalogItem; quantity: number; description: string; price: number }>
  >([])
  const [showCatalogSelector, setShowCatalogSelector] = useState(false)
  const [showContactSelector, setShowContactSelector] = useState(false)
  const [showPreview, setShowPreview] = useState(false)
  const [showSendModal, setShowSendModal] = useState(false)
  const [showMoreActions, setShowMoreActions] = useState(false)
  const [showDiscountOptions, setShowDiscountOptions] = useState(false)
  const [discountType, setDiscountType] = useState<"percentage" | "fixed">("percentage")
  const [discountValue, setDiscountValue] = useState<number>(0)
  const [taxRate, setTaxRate] = useState<number>(0)
  const [showTaxInput, setShowTaxInput] = useState(false)
  const [depositRequired, setDepositRequired] = useState(false)
  const [depositType, setDepositType] = useState<"percentage" | "fixed">("percentage")
  const [depositValue, setDepositValue] = useState<number>(0)
  const [showDepositOptions, setShowDepositOptions] = useState(false)
  const [showSuccessAnimation, setShowSuccessAnimation] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  // References for positioning
  const addFirstItemRef = useRef<HTMLButtonElement>(null)
  const addLineItemRef = useRef<HTMLButtonElement>(null)
  const dateInputRef = useRef<HTMLInputElement>(null)
  const discountButtonRef = useRef<HTMLButtonElement>(null)
  const titleInputRef = useRef<HTMLInputElement>(null)
  const moreActionsRef = useRef<HTMLDivElement>(null)
  const taxInputRef = useRef<HTMLDivElement>(null)
  const taxInputFieldRef = useRef<HTMLInputElement>(null)
  const depositButtonRef = useRef<HTMLButtonElement>(null)

  // Add this function definition before the useEffect hook that uses it
  const formatDateForInput = (date: Date) => {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, "0")
    const day = String(date.getDate()).padStart(2, "0")
    return `${year}-${month}-${day}`
  }

  // Set default expiration date to 30 days from now and format quote date
  useEffect(() => {
    const date = new Date()
    date.setDate(date.getDate() + 30)
    setExpirationDate(date.toISOString().split("T")[0])

    // Format the quote date for the input field
    const formattedDate = formatDateForInput(quoteDate)
    setQuoteDateString(formattedDate)

    // Load data if editing an existing quote
    if (editQuote) {
      if (editQuote.data) {
        setQuoteTitle(editQuote.data.quoteTitle || "Untitled Quote")
        setPurchaseOrderNumber(editQuote.data.purchaseOrderNumber || "")
        setSelectedContact(editQuote.data.selectedContact || null)
        setLineItems(editQuote.data.lineItems || [])
        setNotes(editQuote.data.notes || "")
        setTerms(editQuote.data.terms || "")
        setExpirationDate(editQuote.data.expirationDate || date.toISOString().split("T")[0])
        setTaxRate(editQuote.data.taxRate || 0)
        setDiscountValue(editQuote.data.discountValue || 0)
        setDiscountType(editQuote.data.discountType || "percentage")
        setDepositRequired(editQuote.data.depositRequired || false)
        setDepositValue(editQuote.data.depositValue || 0)
        setDepositType(editQuote.data.depositType || "percentage")
      }
      setQuoteNumber(editQuote.id.replace("#", ""))
    }
  }, [editQuote])

  useEffect(() => {
    setMounted(true)
    return () => setMounted(false)
  }, [])

  // Focus title input when editing
  useEffect(() => {
    if (isEditingTitle && titleInputRef.current) {
      titleInputRef.current.focus()
    }
  }, [isEditingTitle])

  // Handle click outside for more actions dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (moreActionsRef.current && !moreActionsRef.current.contains(event.target as Node)) {
        setShowMoreActions(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  // Handle click outside for date picker
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (showDatePicker && dateInputRef.current && !dateInputRef.current.contains(event.target as Node)) {
        // Check if the click is not on the date picker itself
        const datePicker = document.querySelector(".date-picker-container")
        if (datePicker && !datePicker.contains(event.target as Node)) {
          setShowDatePicker(false)
        }
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [showDatePicker])

  // Handle click outside for tax input
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (showTaxInput && taxInputRef.current && !taxInputRef.current.contains(event.target as Node)) {
        setShowTaxInput(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [showTaxInput])

  if (!isOpen) return null

  const handleAddItem = (item: CatalogItem) => {
    setLineItems([
      ...lineItems,
      {
        item,
        quantity: 1,
        description: item.description,
        price: item.price,
      },
    ])
    setShowCatalogSelector(false)
  }

  const handleRemoveItem = (index: number) => {
    const newItems = [...lineItems]
    newItems.splice(index, 1)
    setLineItems(newItems)
  }

  const handleQuantityChange = (index: number, quantity: number) => {
    const newItems = [...lineItems]
    newItems[index].quantity = quantity
    setLineItems(newItems)
  }

  const handleDescriptionChange = (index: number, description: string) => {
    const newItems = [...lineItems]
    newItems[index].description = description
    setLineItems(newItems)
  }

  const handlePriceChange = (index: number, price: number) => {
    const newItems = [...lineItems]
    newItems[index].price = price
    setLineItems(newItems)
  }

  const handleSelectContact = (contact: Contact) => {
    setSelectedContact(contact)
    setShowContactSelector(false)
  }

  const handleDateSelect = (date: Date) => {
    setQuoteDate(date)
    setQuoteDateString(formatDateForInput(date))
    setShowDatePicker(false)
  }

  const handleDateInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuoteDateString(e.target.value)
    const newDate = new Date(e.target.value)
    if (!isNaN(newDate.getTime())) {
      setQuoteDate(newDate)
    }
  }

  const handleSendQuote = (method: string, data: any) => {
    console.log(`Sending quote via ${method}`, data)

    // Show success animation
    setShowSendModal(false)
    setShowSuccessAnimation(true)

    // After animation, close modal and notify parent
    setTimeout(() => {
      setShowSuccessAnimation(false)

      // Create quote data to pass back to parent
      const quoteData = {
        id: `#${quoteNumber}`,
        contact: selectedContact?.name || "Unknown Contact",
        status: "Sent",
        created: new Date().toLocaleDateString(),
        quoteDate: quoteDate.toLocaleDateString(),
        amount: `$${total.toFixed(2)}`,
        data: {
          quoteTitle,
          purchaseOrderNumber,
          selectedContact,
          lineItems,
          notes,
          terms,
          expirationDate,
          taxRate,
          discountValue,
          discountType,
          depositRequired,
          depositValue,
          depositType,
        },
      }

      // Close modal and notify parent
      if (onQuoteCreated) {
        onQuoteCreated(quoteData)
      }
      onClose()
    }, 2000)
  }

  const handleSaveQuote = () => {
    setIsSaving(true)

    // Create quote data to pass back to parent
    const quoteData = {
      id: `#${quoteNumber}`,
      contact: selectedContact?.name || "Unknown Contact",
      status: "Draft",
      created: "Today, " + new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      quoteDate: quoteDate.toLocaleDateString(),
      amount: `$${total.toFixed(2)}`,
      data: {
        quoteTitle,
        purchaseOrderNumber,
        selectedContact,
        lineItems,
        notes,
        terms,
        expirationDate,
        taxRate,
        discountValue,
        discountType,
        depositRequired,
        depositValue,
        depositType,
      },
    }

    // Simulate saving delay
    setTimeout(() => {
      setIsSaving(false)

      // Close modal and notify parent
      if (onQuoteCreated) {
        onQuoteCreated(quoteData)
      }
      onClose()
    }, 500)
  }

  const handleDiscountTypeChange = (type: "percentage" | "fixed") => {
    setDiscountType(type)
  }

  const handleDiscountValueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number.parseFloat(e.target.value)
    if (!isNaN(value)) {
      setDiscountValue(value)
    } else {
      setDiscountValue(0)
    }
  }

  const handleApplyDiscount = () => {
    setShowDiscountOptions(false)
  }

  const handleRemoveDiscount = () => {
    setDiscountValue(0)
    setShowDiscountOptions(false)
  }

  const handleTaxRateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number.parseFloat(e.target.value)
    if (!isNaN(value)) {
      setTaxRate(value)
    } else {
      setTaxRate(0)
    }
  }

  const handleDepositTypeChange = (type: "percentage" | "fixed") => {
    setDepositType(type)
  }

  const handleDepositValueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number.parseFloat(e.target.value)
    if (!isNaN(value)) {
      setDepositValue(value)
    } else {
      setDepositValue(0)
    }
  }

  const handleApplyDeposit = () => {
    setDepositRequired(true)
    setShowDepositOptions(false)
  }

  const handleRemoveDeposit = () => {
    setDepositRequired(false)
    setDepositValue(0)
    setShowDepositOptions(false)
  }

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuoteTitle(e.target.value)
  }

  const handleTitleBlur = () => {
    setIsEditingTitle(false)
    if (!quoteTitle.trim()) {
      setQuoteTitle("Untitled Quote")
    }
  }

  const handleTitleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleTitleBlur()
    }
  }

  const subtotal = lineItems.reduce((sum, item) => sum + item.quantity * item.price, 0)

  // Calculate discount amount
  const discountAmount = discountType === "percentage" ? (subtotal * discountValue) / 100 : discountValue

  // Calculate tax amount
  const taxableAmount = subtotal - discountAmount
  const taxAmount = (taxableAmount * taxRate) / 100

  // Calculate total
  const total = taxableAmount + taxAmount

  // Calculate deposit amount
  const depositAmount = depositRequired
    ? depositType === "percentage"
      ? (total * depositValue) / 100
      : depositValue
    : 0

  const modalContent = (
    <div
      className="fixed inset-0 bg-white z-[99999] flex flex-col h-screen w-screen font-sul-sans"
      style={{ isolation: "isolate" }}
    >
      {showSuccessAnimation ? (
        <SuccessAnimation />
      ) : showPreview ? (
        <div className="h-screen overflow-auto">
          <QuotePreview
            quoteTitle={quoteTitle}
            quoteNumber={quoteNumber}
            purchaseOrderNumber={purchaseOrderNumber}
            selectedContact={selectedContact}
            lineItems={lineItems}
            notes={notes}
            terms={terms}
            expirationDate={expirationDate}
            taxRate={taxRate}
            discountValue={discountValue}
            discountType={discountType}
            depositRequired={depositRequired}
            depositValue={depositValue}
            depositType={depositType}
            onBack={() => setShowPreview(false)}
          />
        </div>
      ) : (
        <>
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
            <div className="flex flex-col">
              <div className="flex items-center">
                <button onClick={onClose} className="mr-4 text-gray-500 hover:text-gray-700">
                  <X size={20} />
                </button>
                <h2 className="text-lg font-medium text-gray-800 font-poppins">Create a quote</h2>
              </div>
              <div className="ml-10 mt-1 flex items-center">
                {isEditingTitle ? (
                  <input
                    ref={titleInputRef}
                    type="text"
                    value={quoteTitle}
                    onChange={handleTitleChange}
                    onBlur={handleTitleBlur}
                    onKeyDown={handleTitleKeyDown}
                    className="border border-gray-300 rounded px-2 py-1 text-sm w-64 text-gray-800"
                    placeholder=""
                    onClick={(e) => {
                      const input = e.target as HTMLInputElement
                      input.select()
                    }}
                  />
                ) : (
                  <div
                    className="flex items-center text-sm text-gray-600 hover:text-gray-800 cursor-pointer"
                    onClick={() => setIsEditingTitle(true)}
                  >
                    <span className="mr-1">{quoteTitle}</span>
                    <Edit2 size={14} />
                  </div>
                )}
                <span className="ml-2 text-xs text-gray-500">(Internal reference only)</span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <div className="relative" ref={moreActionsRef}>
                <button
                  onClick={() => setShowMoreActions(!showMoreActions)}
                  className="flex items-center text-blue-600 hover:text-blue-700 px-3 py-1.5 border border-gray-200 rounded-md"
                >
                  <span className="mr-1">More actions</span>
                  <ChevronDown size={16} />
                </button>
                {showMoreActions && (
                  <div className="absolute right-0 mt-1 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-10">
                    <div className="py-1">
                      <button
                        onClick={() => {
                          setShowMoreActions(false)
                          alert("Quote link copied to clipboard")
                        }}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Copy quote link
                      </button>
                      <button
                        onClick={() => {
                          setShowMoreActions(false)
                          alert("Printing quote...")
                        }}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Print quote
                      </button>
                      <div className="border-t border-gray-200 my-1"></div>
                      <button
                        onClick={() => {
                          setShowMoreActions(false)
                          if (confirm("Are you sure you want to delete this quote?")) {
                            onClose()
                          }
                        }}
                        className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                )}
              </div>
              <button
                onClick={handleSaveQuote}
                disabled={isSaving}
                className="flex items-center px-4 py-1.5 border border-gray-200 rounded-md text-blue-600 hover:text-blue-700"
              >
                <Save size={16} className="mr-1" />
                Save
              </button>
              <button
                onClick={() => setShowPreview(true)}
                className="flex items-center px-4 py-1.5 border border-gray-200 rounded-md text-blue-600 hover:text-blue-700"
              >
                <Eye size={16} className="mr-1" />
                Preview
              </button>
              <button
                onClick={() => setShowSendModal(true)}
                className="px-4 py-1.5 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Send...
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6">
            <div className="max-w-4xl mx-auto bg-white border border-gray-200 rounded-lg p-8">
              <div className="flex justify-between items-start mb-8">
                {/* Business info */}
                <div className="flex items-start">
                  <div className="bg-[#0A3254] w-16 h-16 flex items-center justify-center text-white text-xl font-bold rounded-sm mr-4">
                    ABS
                  </div>
                  <div>
                    <div className="text-gray-700 font-medium">Acme Business Solutions</div>
                    <div className="text-gray-600 text-sm">123 Main Street, Suite 400</div>
                    <div className="text-gray-600 text-sm">Springfield, IL 62701</div>
                  </div>
                </div>

                {/* Quote number and PO number */}
                <div className="text-right">
                  <div className="flex flex-col items-end">
                    <div>
                      <div className="text-gray-600 text-sm mb-1">Quote #</div>
                      <div className="text-gray-800">{quoteNumber}</div>
                    </div>
                    <div className="mt-3">
                      <div className="text-gray-600 text-sm mb-1">PO #</div>
                      <input
                        type="text"
                        value={purchaseOrderNumber}
                        onChange={(e) => setPurchaseOrderNumber(e.target.value)}
                        placeholder="Enter PO number"
                        className="border border-gray-300 rounded-md py-1 px-2 text-sm text-gray-800 w-32"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                {/* To */}
                <div>
                  <div className="text-gray-600 mb-2">To</div>
                  <div className="relative w-full md:w-3/4">
                    {selectedContact ? (
                      <div
                        className="border border-gray-300 rounded-md p-3 cursor-pointer hover:border-blue-300"
                        onClick={() => setShowContactSelector(!showContactSelector)}
                      >
                        <div className="font-medium text-gray-800 bg-blue-100 inline-block px-2 py-1 rounded">
                          {selectedContact.name}
                        </div>
                        <div className="text-sm text-gray-500 mt-1">{selectedContact.email}</div>
                        <button className="mt-2 text-xs text-blue-600 hover:text-blue-700">Change contact</button>
                      </div>
                    ) : (
                      <button
                        onClick={() => setShowContactSelector(!showContactSelector)}
                        className="w-full border border-dashed border-gray-300 rounded-md p-3 text-left text-blue-600 hover:text-blue-700 hover:border-blue-300 transition-colors"
                      >
                        Choose a contact
                      </button>
                    )}
                    {showContactSelector && (
                      <ContactSelector
                        selectedContact={selectedContact}
                        onSelectContact={handleSelectContact}
                        onClose={() => setShowContactSelector(false)}
                      />
                    )}
                  </div>
                </div>

                {/* Quote date */}
                <div>
                  <div className="text-gray-600 mb-2">Quote date</div>
                  <div className="relative">
                    <div className="relative">
                      <input
                        ref={dateInputRef}
                        type="text"
                        value={new Date(quoteDateString).toLocaleDateString()}
                        readOnly
                        className="border border-gray-300 rounded-md py-2 pl-3 pr-10 text-gray-800 w-full cursor-pointer"
                        onClick={() => setShowDatePicker(!showDatePicker)}
                      />
                      <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none">
                        <Calendar size={16} />
                      </div>
                    </div>
                    {showDatePicker && (
                      <div className="absolute top-full left-0 mt-1 z-10 date-picker-container">
                        <DatePicker
                          selectedDate={quoteDate}
                          onSelect={handleDateSelect}
                          onClose={() => setShowDatePicker(false)}
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Total amount */}
                <div>
                  <div className="text-gray-600 mb-2">Total amount</div>
                  <div className="text-gray-800 text-lg font-bold">${total.toFixed(2)}</div>
                  {depositRequired && (
                    <div className="text-sm text-blue-600 mt-1">Deposit required: ${depositAmount.toFixed(2)}</div>
                  )}
                </div>
              </div>

              {/* Line items */}
              <div className="mb-6">
                <div className="grid grid-cols-12 gap-4 mb-2 text-sm text-gray-600">
                  <div className="col-span-5">Item</div>
                  <div className="col-span-2 text-right">Price</div>
                  <div className="col-span-2 text-center">Quantity</div>
                  <div className="col-span-2 text-right">Total</div>
                  <div className="col-span-1"></div>
                </div>

                {lineItems.length > 0 ? (
                  lineItems.map((lineItem, index) => (
                    <div key={index} className="grid grid-cols-12 gap-4 py-3 border-t border-gray-200 items-center">
                      <div className="col-span-5">
                        <div className="font-medium text-gray-800">{lineItem.item.name}</div>
                        <div className="text-sm text-gray-500">{lineItem.description}</div>
                      </div>
                      <div className="col-span-2">
                        <input
                          type="number"
                          value={lineItem.price}
                          onChange={(e) => handlePriceChange(index, Number(e.target.value))}
                          className="w-full border border-gray-300 rounded-md py-1 px-2 text-right text-gray-800"
                        />
                      </div>
                      <div className="col-span-2">
                        <input
                          type="number"
                          value={lineItem.quantity}
                          onChange={(e) => handleQuantityChange(index, Number(e.target.value))}
                          className="w-full border border-gray-300 rounded-md py-1 px-2 text-center text-gray-800"
                        />
                      </div>
                      <div className="col-span-2 text-right font-medium text-gray-800">
                        ${(lineItem.quantity * lineItem.price).toFixed(2)}
                      </div>
                      <div className="col-span-1 text-right">
                        <button className="text-gray-400 hover:text-red-500" onClick={() => handleRemoveItem(index)}>
                          <X size={18} />
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="py-8 border-t border-gray-200">
                    <div className="flex flex-col items-start pl-4">
                      <div className="text-gray-500 mb-2">No items added yet</div>
                      <div className="relative inline-block">
                        <button
                          ref={addFirstItemRef}
                          onClick={() => setShowCatalogSelector(true)}
                          className="inline-flex items-center text-blue-600 hover:text-blue-700"
                        >
                          <Plus size={16} className="mr-1" />
                          Add your first item
                        </button>
                        {showCatalogSelector && (
                          <div className="absolute left-0 top-full mt-1 z-10">
                            <CatalogSelector
                              onSelectItem={handleAddItem}
                              onClose={() => setShowCatalogSelector(false)}
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {lineItems.length > 0 && (
                  <div className="mt-4 border-t border-gray-200 pt-4 relative">
                    <div className="relative inline-block">
                      <button
                        ref={addLineItemRef}
                        onClick={() => setShowCatalogSelector(!showCatalogSelector)}
                        className="flex items-center text-blue-600 hover:text-blue-700"
                      >
                        <Plus size={16} className="mr-1" />
                        Add a line item
                      </button>
                      {showCatalogSelector && (
                        <div className="absolute left-0 top-full mt-1 z-10">
                          <CatalogSelector onSelectItem={handleAddItem} onClose={() => setShowCatalogSelector(false)} />
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Totals */}
              <div className="flex justify-end mb-6">
                <div className="w-64">
                  <div className="flex justify-between py-2">
                    <div className="text-gray-600">Subtotal</div>
                    <div className="font-medium text-gray-800">${subtotal.toFixed(2)}</div>
                  </div>

                  {/* Discount */}
                  <div className="flex justify-between py-2 relative">
                    <div className="text-gray-600">
                      {discountValue > 0 ? (
                        <div className="flex items-center">
                          <span className="mr-2">
                            {discountType === "percentage" ? `Discount (${discountValue}%)` : "Discount"}
                          </span>
                          <button
                            ref={discountButtonRef}
                            onClick={() => setShowDiscountOptions(!showDiscountOptions)}
                            className="text-blue-600 hover:text-blue-700"
                          >
                            <ChevronDown size={14} />
                          </button>
                        </div>
                      ) : (
                        <button
                          ref={discountButtonRef}
                          onClick={() => setShowDiscountOptions(!showDiscountOptions)}
                          className="text-blue-600 hover:text-blue-700 text-sm flex items-center"
                        >
                          <Plus size={14} className="mr-1" />
                          Add a discount
                        </button>
                      )}
                    </div>
                    <div className="font-medium text-gray-800">
                      {discountValue > 0 ? `-$${discountAmount.toFixed(2)}` : "$0.00"}
                    </div>

                    {/* Discount options dropdown */}
                    {showDiscountOptions && (
                      <div className="absolute top-full right-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-10 w-64 p-3">
                        <div className="mb-3">
                          <div className="text-sm font-medium text-gray-700 mb-2">Discount type</div>
                          <div className="flex space-x-2">
                            <button
                              onClick={() => handleDiscountTypeChange("percentage")}
                              className={`flex-1 flex items-center justify-center py-1 px-2 rounded ${
                                discountType === "percentage"
                                  ? "bg-blue-100 text-blue-700 border border-blue-300"
                                  : "bg-gray-100 text-gray-700 border border-transparent"
                              }`}
                            >
                              <Percent size={14} className="mr-1" />
                              Percentage
                            </button>
                            <button
                              onClick={() => handleDiscountTypeChange("fixed")}
                              className={`flex-1 flex items-center justify-center py-1 px-2 rounded ${
                                discountType === "fixed"
                                  ? "bg-blue-100 text-blue-700 border border-blue-300"
                                  : "bg-gray-100 text-gray-700 border border-transparent"
                              }`}
                            >
                              <DollarSign size={14} className="mr-1" />
                              Fixed
                            </button>
                          </div>
                        </div>

                        <div className="mb-3">
                          <div className="text-sm font-medium text-gray-700 mb-2">
                            {discountType === "percentage" ? "Percentage (%)" : "Amount ($)"}
                          </div>
                          <input
                            type="number"
                            value={discountValue || ""}
                            onChange={handleDiscountValueChange}
                            min="0"
                            step={discountType === "percentage" ? "1" : "0.01"}
                            max={discountType === "percentage" ? "100" : undefined}
                            className="w-full border border-gray-300 rounded-md py-1 px-2 text-gray-800"
                            placeholder={discountType === "percentage" ? "Enter percentage" : "Enter amount"}
                          />
                        </div>

                        <div className="flex justify-end space-x-2">
                          <button
                            onClick={handleRemoveDiscount}
                            className="px-3 py-1 text-sm text-gray-600 hover:text-gray-800"
                          >
                            {discountValue > 0 ? "Remove" : "Cancel"}
                          </button>
                          <button
                            onClick={handleApplyDiscount}
                            className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700"
                          >
                            Apply
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Tax */}
                  <div className="flex justify-between py-2 relative">
                    <div className="text-gray-600">
                      {taxRate > 0 ? (
                        <div className="flex items-center">
                          <span className="mr-2">Tax ({taxRate}%)</span>
                          <button
                            onClick={() => setShowTaxInput(!showTaxInput)}
                            className="text-blue-600 hover:text-blue-700"
                          >
                            <ChevronDown size={14} />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => setShowTaxInput(!showTaxInput)}
                          className="text-blue-600 hover:text-blue-700 text-sm flex items-center"
                        >
                          <Plus size={14} className="mr-1" />
                          Add tax
                        </button>
                      )}
                    </div>
                    <div className="font-medium text-gray-800">
                      {taxRate > 0 ? `$${taxAmount.toFixed(2)}` : "$0.00"}
                    </div>

                    {/* Tax input dropdown */}
                    {showTaxInput && (
                      <div
                        ref={taxInputRef}
                        className="absolute top-full right-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-10 w-64 p-3"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="mb-3">
                          <div className="text-sm font-medium text-gray-700 mb-2">Tax rate (%)</div>
                          <input
                            ref={taxInputFieldRef}
                            type="number"
                            value={taxRate || ""}
                            onChange={handleTaxRateChange}
                            min="0"
                            step="0.1"
                            max="100"
                            className="w-full border border-gray-300 rounded-md py-1 px-2 text-gray-800"
                            placeholder="Enter tax rate"
                            onClick={(e) => e.stopPropagation()}
                          />
                        </div>

                        <div className="flex justify-end space-x-2">
                          <button
                            onClick={() => {
                              setTaxRate(0)
                              setShowTaxInput(false)
                            }}
                            className="px-3 py-1 text-sm text-gray-600 hover:text-gray-800"
                          >
                            {taxRate > 0 ? "Remove" : "Cancel"}
                          </button>
                          <button
                            onClick={() => setShowTaxInput(false)}
                            className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700"
                          >
                            Apply
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Total */}
                  <div className="flex justify-between py-2 border-t border-gray-200 font-bold">
                    <div className="text-gray-800">Quote total (USD)</div>
                    <div className="text-gray-800">${total.toFixed(2)}</div>
                  </div>

                  {/* Deposit */}
                  <div className="flex justify-between py-2 relative mt-2">
                    <div className="text-gray-600">
                      {depositRequired ? (
                        <div className="flex items-center">
                          <span className="mr-2">
                            {depositType === "percentage" ? `Deposit required (${depositValue}%)` : "Deposit required"}
                          </span>
                          <button
                            ref={depositButtonRef}
                            onClick={() => setShowDepositOptions(!showDepositOptions)}
                            className="text-blue-600 hover:text-blue-700"
                          >
                            <ChevronDown size={14} />
                          </button>
                        </div>
                      ) : (
                        <button
                          ref={depositButtonRef}
                          onClick={() => setShowDepositOptions(!showDepositOptions)}
                          className="text-blue-600 hover:text-blue-700 text-sm flex items-center"
                        >
                          <CreditCard size={14} className="mr-1" />
                          Request a deposit
                        </button>
                      )}
                    </div>
                    <div className="font-medium text-gray-800">
                      {depositRequired ? `$${depositAmount.toFixed(2)}` : "-"}
                    </div>

                    {/* Deposit options dropdown */}
                    {showDepositOptions && (
                      <div className="absolute top-full right-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-10 w-64 p-3">
                        <div className="mb-3">
                          <div className="text-sm font-medium text-gray-700 mb-2">Deposit type</div>
                          <div className="flex space-x-2">
                            <button
                              onClick={() => handleDepositTypeChange("percentage")}
                              className={`flex-1 flex items-center justify-center py-1 px-2 rounded ${
                                depositType === "percentage"
                                  ? "bg-blue-100 text-blue-700 border border-blue-300"
                                  : "bg-gray-100 text-gray-700 border border-transparent"
                              }`}
                            >
                              <Percent size={14} className="mr-1" />
                              Percentage
                            </button>
                            <button
                              onClick={() => handleDepositTypeChange("fixed")}
                              className={`flex-1 flex items-center justify-center py-1 px-2 rounded ${
                                depositType === "fixed"
                                  ? "bg-blue-100 text-blue-700 border border-blue-300"
                                  : "bg-gray-100 text-gray-700 border border-transparent"
                              }`}
                            >
                              <DollarSign size={14} className="mr-1" />
                              Fixed
                            </button>
                          </div>
                        </div>

                        <div className="mb-3">
                          <div className="text-sm font-medium text-gray-700 mb-2">
                            {depositType === "percentage" ? "Percentage (%)" : "Amount ($)"}
                          </div>
                          <input
                            type="number"
                            value={depositValue || ""}
                            onChange={handleDepositValueChange}
                            min="0"
                            step={depositType === "percentage" ? "1" : "0.01"}
                            max={depositType === "percentage" ? "100" : undefined}
                            className="w-full border border-gray-300 rounded-md py-1 px-2 text-gray-800"
                            placeholder={depositType === "percentage" ? "Enter percentage" : "Enter amount"}
                          />
                        </div>

                        <div className="flex justify-end space-x-2">
                          <button
                            onClick={handleRemoveDeposit}
                            className="px-3 py-1 text-sm text-gray-600 hover:text-gray-800"
                          >
                            {depositRequired ? "Remove" : "Cancel"}
                          </button>
                          <button
                            onClick={handleApplyDeposit}
                            className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700"
                          >
                            Apply
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Notes */}
              <div className="mb-6">
                <div className="text-gray-600 mb-2">Notes</div>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 h-24 text-gray-800"
                  placeholder="Add a note (optional)"
                />
              </div>

              {/* Terms */}
              <div className="mb-6">
                <div className="text-gray-600 mb-2">Terms</div>
                <textarea
                  value={terms}
                  onChange={(e) => setTerms(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 h-24 text-gray-800"
                  placeholder="Add terms (optional)"
                />
              </div>

              {/* Attachments */}
              <div>
                <div className="text-gray-600 mb-2">Attachments</div>
                <button className="flex items-center text-blue-600 hover:text-blue-700 border border-gray-300 rounded-md px-3 py-2">
                  <Paperclip size={16} className="mr-2" />
                  Attach a file
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Send Quote Modal */}
      {showSendModal && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-start justify-center z-[100000]"
          style={{ paddingTop: "10vh" }}
        >
          <div className="bg-white rounded-lg shadow-lg w-full max-w-3xl overflow-hidden" style={{ maxHeight: "80vh" }}>
            <SendQuoteModal
              quoteNumber={quoteNumber}
              totalAmount={total}
              onClose={() => setShowSendModal(false)}
              onSend={handleSendQuote}
            />
          </div>
        </div>
      )}
    </div>
  )

  // Use createPortal to render the modal at the document root level
  return mounted ? createPortal(modalContent, document.body) : null
}
