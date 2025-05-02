"use client"

import { useState } from "react"
import { X, Mail, MessageSquare, Link2, CreditCard } from "lucide-react"

interface SendInvoiceModalProps {
  invoiceNumber: string
  totalAmount: number
  onClose: () => void
  onSend: (method: string, data: any) => void
}

export default function SendInvoiceModal({ invoiceNumber, totalAmount, onClose, onSend }: SendInvoiceModalProps) {
  const [selectedMethod, setSelectedMethod] = useState<"email" | "text" | "link" | "charge">("email")
  const [recipientEmail, setRecipientEmail] = useState("client@example.com")
  const [emailSubject, setEmailSubject] = useState(`Invoice #${invoiceNumber} from Acme Business Solutions`)
  const [emailMessage, setEmailMessage] = useState(
    `Please review the attached invoice. Total amount: $${totalAmount.toFixed(2)}\n\nFeel free to contact us if you have any questions.`,
  )
  const [phoneNumber, setPhoneNumber] = useState("(555) 123-4567")
  const [textMessage, setTextMessage] = useState(
    `Here's your invoice #${invoiceNumber} from Acme Business Solutions. Total: $${totalAmount.toFixed(2)}. Click the link to view: [INVOICE_LINK]`,
  )

  const handleSend = () => {
    switch (selectedMethod) {
      case "email":
        onSend("email", { recipientEmail, emailSubject, emailMessage })
        break
      case "text":
        onSend("text", { phoneNumber, textMessage })
        break
      case "link":
        onSend("link", {})
        break
      case "charge":
        onSend("charge", {})
        break
    }
    onClose()
  }

  return (
    <div className="flex flex-col h-full font-sul-sans">
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
        <div className="flex items-center">
          <button onClick={onClose} className="mr-4 text-gray-500 hover:text-gray-700">
            <X size={20} />
          </button>
          <h2 className="text-lg font-medium text-gray-800">Send Invoice</h2>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden" style={{ minHeight: "400px" }}>
        {/* Left sidebar with options */}
        <div className="w-64 border-r border-gray-200 overflow-y-auto">
          <div className="py-2">
            <button
              className={`w-full text-left px-4 py-3 flex items-center ${
                selectedMethod === "email" ? "bg-blue-50 text-blue-600" : "text-gray-700 hover:bg-gray-50"
              }`}
              onClick={() => setSelectedMethod("email")}
            >
              <Mail size={18} className="mr-3" />
              <span>Send email</span>
              <span className="ml-auto text-gray-400">›</span>
            </button>

            <button
              className={`w-full text-left px-4 py-3 flex items-center ${
                selectedMethod === "text" ? "bg-blue-50 text-blue-600" : "text-gray-700 hover:bg-gray-50"
              }`}
              onClick={() => setSelectedMethod("text")}
            >
              <MessageSquare size={18} className="mr-3" />
              <span>Send text</span>
              <span className="ml-auto text-gray-400">›</span>
            </button>

            <button
              className={`w-full text-left px-4 py-3 flex items-center ${
                selectedMethod === "link" ? "bg-blue-50 text-blue-600" : "text-gray-700 hover:bg-gray-50"
              }`}
              onClick={() => setSelectedMethod("link")}
            >
              <Link2 size={18} className="mr-3" />
              <span>Share link</span>
              <span className="ml-auto text-gray-400">›</span>
            </button>

            <button
              className={`w-full text-left px-4 py-3 flex items-center ${
                selectedMethod === "charge" ? "bg-blue-50 text-blue-600" : "text-gray-700 hover:bg-gray-50"
              }`}
              onClick={() => setSelectedMethod("charge")}
            >
              <CreditCard size={18} className="mr-3" />
              <span>Charge manually</span>
              <span className="ml-auto text-gray-400">›</span>
            </button>
          </div>
        </div>

        {/* Right content area - Using fixed height container with overflow */}
        <div className="flex-1 overflow-y-auto">
          {/* Email content */}
          <div className={`p-6 ${selectedMethod === "email" ? "block" : "hidden"}`}>
            <div className="max-w-lg">
              <div className="mb-4">
                <label htmlFor="recipient" className="block text-sm font-medium text-gray-700 mb-1">
                  To
                </label>
                <input
                  type="email"
                  id="recipient"
                  value={recipientEmail}
                  onChange={(e) => setRecipientEmail(e.target.value)}
                  className="w-full border border-gray-300 rounded-md py-2 px-3 text-gray-800"
                />
              </div>

              <div className="mb-4">
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  value={emailSubject}
                  onChange={(e) => setEmailSubject(e.target.value)}
                  className="w-full border border-gray-300 rounded-md py-2 px-3 text-gray-800"
                />
              </div>

              <div className="mb-4">
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                  Message
                </label>
                <textarea
                  id="message"
                  value={emailMessage}
                  onChange={(e) => setEmailMessage(e.target.value)}
                  rows={6}
                  className="w-full border border-gray-300 rounded-md py-2 px-3 text-gray-800"
                />
              </div>
            </div>
          </div>

          {/* Text content */}
          <div className={`p-6 ${selectedMethod === "text" ? "block" : "hidden"}`}>
            <div className="max-w-lg">
              <div className="mb-4">
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="w-full border border-gray-300 rounded-md py-2 px-3 text-gray-800"
                />
              </div>

              <div className="mb-4">
                <label htmlFor="text-message" className="block text-sm font-medium text-gray-700 mb-1">
                  Message
                </label>
                <textarea
                  id="text-message"
                  value={textMessage}
                  onChange={(e) => setTextMessage(e.target.value)}
                  rows={4}
                  className="w-full border border-gray-300 rounded-md py-2 px-3 text-gray-800"
                />
              </div>
            </div>
          </div>

          {/* Link content */}
          <div className={`p-6 ${selectedMethod === "link" ? "block" : "hidden"}`}>
            <div className="max-w-lg">
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-1">Invoice Link</label>
                <div className="flex">
                  <input
                    type="text"
                    value={`https://thryv.com/biz/acme/invoice/${invoiceNumber}`}
                    readOnly
                    className="flex-1 border border-gray-300 rounded-l-md py-2 px-3 bg-gray-50 text-gray-800"
                  />
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-r-md hover:bg-blue-700">Copy</button>
                </div>
                <p className="text-sm text-gray-500 mt-2">
                  This link will allow your client to view and pay the invoice online.
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Share via</label>
                <div className="flex space-x-2">
                  <button className="flex-1 bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700">Email</button>
                  <button className="flex-1 bg-green-600 text-white py-2 rounded-md hover:bg-green-700">
                    WhatsApp
                  </button>
                  <button className="flex-1 bg-blue-400 text-white py-2 rounded-md hover:bg-blue-500">SMS</button>
                </div>
              </div>
            </div>
          </div>

          {/* Charge content */}
          <div className={`p-6 ${selectedMethod === "charge" ? "block" : "hidden"}`}>
            <div className="max-w-lg">
              <div className="bg-gray-100 p-6 rounded-md text-center">
                <CreditCard size={48} className="mx-auto mb-3 text-gray-600" />
                <div className="text-lg font-medium text-gray-800 mb-1">No payment methods on file</div>
                <div className="text-sm text-gray-600 mb-4">Add a payment method to charge this client</div>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
                  Add Payment Method
                </button>
              </div>
              <p className="text-sm text-gray-500 mt-4">
                Adding a payment method will allow you to charge the client directly for this invoice. The client will
                receive a receipt once the payment is processed.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-gray-200 p-4 flex justify-end">
        <button
          onClick={onClose}
          className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 mr-2"
        >
          Cancel
        </button>
        <button onClick={handleSend} className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
          Send invoice
        </button>
      </div>
    </div>
  )
}
