"use client"
import { ArrowLeft, Printer, Link2, Download } from "lucide-react"
import type { Contact } from "@/data/contacts"
import type { CatalogItem } from "@/data/catalog-items"

interface QuotePreviewProps {
  quoteTitle: string
  quoteNumber: string
  purchaseOrderNumber?: string
  selectedContact: Contact | null
  lineItems: Array<{ item: CatalogItem; quantity: number; description: string; price: number }>
  notes: string
  terms: string
  expirationDate: string
  taxRate?: number
  discountValue?: number
  discountType?: "percentage" | "fixed"
  depositRequired?: boolean
  depositValue?: number
  depositType?: "percentage" | "fixed"
  onBack: () => void
}

export default function QuotePreview({
  quoteTitle,
  quoteNumber,
  purchaseOrderNumber,
  selectedContact,
  lineItems,
  notes,
  terms,
  expirationDate,
  taxRate = 0,
  discountValue = 0,
  discountType = "percentage",
  depositRequired = false,
  depositValue = 0,
  depositType = "percentage",
  onBack,
}: QuotePreviewProps) {
  const subtotal = lineItems.reduce((sum, item) => sum + item.quantity * item.price, 0)

  // Calculate discount
  const discountAmount = discountType === "percentage" ? (subtotal * discountValue) / 100 : discountValue

  // Calculate tax
  const taxableAmount = subtotal - discountAmount
  const taxAmount = (taxableAmount * (taxRate || 0)) / 100

  // Calculate total
  const total = taxableAmount + taxAmount

  // Calculate deposit
  const depositAmount = depositRequired
    ? depositType === "percentage"
      ? (total * depositValue) / 100
      : depositValue
    : 0

  return (
    <div className="bg-gray-100 min-h-screen font-sul-sans overflow-y-auto max-h-screen">
      <div className="max-w-4xl mx-auto bg-white shadow-md mb-8">
        {/* Header toolbar */}
        <div className="bg-gray-800 text-white p-4 flex items-center justify-between">
          <button onClick={onBack} className="flex items-center text-sm hover:text-gray-300">
            <ArrowLeft size={16} className="mr-1" />
            Back to Edit
          </button>
          <div className="text-lg font-medium font-poppins">Quote Preview</div>
          <div className="flex space-x-3">
            <button className="p-2 hover:bg-gray-700 rounded-md">
              <Printer size={18} />
            </button>
            <button className="p-2 hover:bg-gray-700 rounded-md">
              <Link2 size={18} />
            </button>
            <button className="p-2 hover:bg-gray-700 rounded-md">
              <Download size={18} />
            </button>
          </div>
        </div>

        {/* Quote content */}
        <div className="p-8">
          {/* Business and client info */}
          <div className="flex justify-between mb-8">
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
            <div className="text-right">
              <div className="text-2xl font-bold text-gray-800 mb-2">QUOTE</div>
              <div className="text-gray-600 text-sm">Quote #: {quoteNumber}</div>
              {purchaseOrderNumber && <div className="text-gray-600 text-sm">PO #: {purchaseOrderNumber}</div>}
              <div className="text-gray-600 text-sm">Date: {new Date().toLocaleDateString()}</div>
              <div className="text-gray-600 text-sm">Expires: {expirationDate}</div>
            </div>
          </div>

          {/* Client info */}
          {selectedContact && (
            <div className="mb-8">
              <div className="text-gray-600 mb-1">To:</div>
              <div className="font-medium text-gray-800">{selectedContact.name}</div>
              {selectedContact.company && <div className="text-gray-700">{selectedContact.company}</div>}
              {selectedContact.address && (
                <>
                  <div className="text-gray-700">{selectedContact.address.street}</div>
                  <div className="text-gray-700">
                    {selectedContact.address.city}, {selectedContact.address.state} {selectedContact.address.zip}
                  </div>
                  <div className="text-gray-700">{selectedContact.address.country}</div>
                </>
              )}
              <div className="text-gray-700">{selectedContact.email}</div>
              <div className="text-gray-700">{selectedContact.phone}</div>
            </div>
          )}

          {/* Line items */}
          <div className="mb-8">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-300">
                  <th className="text-left py-2 text-gray-600">Item</th>
                  <th className="text-center py-2 text-gray-600">Qty</th>
                  <th className="text-right py-2 text-gray-600">Price</th>
                  <th className="text-right py-2 text-gray-600">Amount</th>
                </tr>
              </thead>
              <tbody>
                {lineItems.map((lineItem, index) => (
                  <tr key={index} className="border-b border-gray-200">
                    <td className="py-3">
                      <div className="font-medium text-gray-800">{lineItem.item.name}</div>
                      <div className="text-sm text-gray-600">{lineItem.description}</div>
                      {lineItem.item.type === "subscription" && (
                        <div className="text-xs text-gray-500">Billed {lineItem.item.billingCycle}</div>
                      )}
                    </td>
                    <td className="py-3 text-center text-gray-800">{lineItem.quantity}</td>
                    <td className="py-3 text-right text-gray-800">${lineItem.price.toFixed(2)}</td>
                    <td className="py-3 text-right text-gray-800">
                      ${(lineItem.quantity * lineItem.price).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Totals */}
          <div className="flex justify-end mb-8">
            <div className="w-64">
              <div className="flex justify-between py-2">
                <div className="text-gray-600">Subtotal</div>
                <div className="font-medium text-gray-800">${subtotal.toFixed(2)}</div>
              </div>

              {discountValue > 0 && (
                <div className="flex justify-between py-2">
                  <div className="text-gray-600">
                    {discountType === "percentage" ? `Discount (${discountValue}%)` : "Discount"}
                  </div>
                  <div className="font-medium text-gray-800">-${discountAmount.toFixed(2)}</div>
                </div>
              )}

              {taxRate > 0 && (
                <div className="flex justify-between py-2">
                  <div className="text-gray-600">Tax ({taxRate}%)</div>
                  <div className="font-medium text-gray-800">${taxAmount.toFixed(2)}</div>
                </div>
              )}

              <div className="flex justify-between py-2 border-t border-gray-300 font-bold">
                <div className="text-gray-800">Total</div>
                <div className="text-gray-800">${total.toFixed(2)}</div>
              </div>

              {depositRequired && (
                <div className="flex justify-between py-2 mt-2 bg-blue-50 px-2 rounded">
                  <div className="text-blue-700 font-medium">
                    {depositType === "percentage" ? `Deposit (${depositValue}%)` : "Deposit required"}
                  </div>
                  <div className="text-blue-700 font-medium">${depositAmount.toFixed(2)}</div>
                </div>
              )}
            </div>
          </div>

          {/* Notes */}
          {notes && (
            <div className="mb-8">
              <div className="font-medium text-gray-800 mb-2">Notes</div>
              <div className="text-gray-700 whitespace-pre-line">{notes}</div>
            </div>
          )}

          {/* Terms */}
          {terms && (
            <div className="mb-8">
              <div className="font-medium text-gray-800 mb-2">Terms & Conditions</div>
              <div className="text-gray-700 whitespace-pre-line">{terms}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
