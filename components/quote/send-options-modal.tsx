"use client"

import { useState } from "react"
import { X, Mail, MessageSquare, Link2, CreditCard, Check } from "lucide-react"

interface SendOptionsModalProps {
  onClose: () => void
}

export default function SendOptionsModal({ onClose }: SendOptionsModalProps) {
  const [selectedMethod, setSelectedMethod] = useState<"email" | "text" | "link" | "charge">("email")
  const [emailSubject, setEmailSubject] = useState("Your quote from JRBOND1")
  const [emailMessage, setEmailMessage] = useState(
    "Please review the attached quote. Feel free to contact us if you have any questions.",
  )
  const [recipientEmail, setRecipientEmail] = useState("")

  return (
    <div className="fixed inset-0 bg-white z-[100000] flex flex-col h-screen w-screen">
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
        <div className="flex items-center">
          <button onClick={onClose} className="mr-4 text-gray-500 hover:text-gray-700">
            <X size={20} />
          </button>
          <h2 className="text-lg font-medium text-gray-800">Send Quote</h2>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={onClose}
            className="px-4 py-1.5 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button className="px-4 py-1.5 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center">
            <Check size={16} className="mr-1" />
            {selectedMethod === "email" && "Send Email"}
            {selectedMethod === "text" && "Send Text"}
            {selectedMethod === "link" && "Create Link"}
            {selectedMethod === "charge" && "Charge Client"}
          </button>
        </div>
      </div>

      <div className="p-6 overflow-y-auto">
        <div className="max-w-2xl mx-auto">
          <div className="flex space-x-2 mb-6">
            <button
              className={`flex-1 flex flex-col items-center justify-center p-3 rounded-md ${
                selectedMethod === "email"
                  ? "bg-blue-100 text-blue-700 border border-blue-300"
                  : "bg-gray-100 text-gray-700 border border-transparent"
              }`}
              onClick={() => setSelectedMethod("email")}
            >
              <Mail size={24} className="mb-2" />
              <span>Email</span>
            </button>
            <button
              className={`flex-1 flex flex-col items-center justify-center p-3 rounded-md ${
                selectedMethod === "text"
                  ? "bg-blue-100 text-blue-700 border border-blue-300"
                  : "bg-gray-100 text-gray-700 border border-transparent"
              }`}
              onClick={() => setSelectedMethod("text")}
            >
              <MessageSquare size={24} className="mb-2" />
              <span>Text</span>
            </button>
            <button
              className={`flex-1 flex flex-col items-center justify-center p-3 rounded-md ${
                selectedMethod === "link"
                  ? "bg-blue-100 text-blue-700 border border-blue-300"
                  : "bg-gray-100 text-gray-700 border border-transparent"
              }`}
              onClick={() => setSelectedMethod("link")}
            >
              <Link2 size={24} className="mb-2" />
              <span>Share Link</span>
            </button>
            <button
              className={`flex-1 flex flex-col items-center justify-center p-3 rounded-md ${
                selectedMethod === "charge"
                  ? "bg-blue-100 text-blue-700 border border-blue-300"
                  : "bg-gray-100 text-gray-700 border border-transparent"
              }`}
              onClick={() => setSelectedMethod("charge")}
            >
              <CreditCard size={24} className="mb-2" />
              <span>Charge</span>
            </button>
          </div>

          {selectedMethod === "email" && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">To</label>
                <input
                  type="email"
                  value={recipientEmail}
                  onChange={(e) => setRecipientEmail(e.target.value)}
                  placeholder="client@example.com"
                  className="w-full border border-gray-300 rounded-md py-2 px-3"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                <input
                  type="text"
                  value={emailSubject}
                  onChange={(e) => setEmailSubject(e.target.value)}
                  className="w-full border border-gray-300 rounded-md py-2 px-3"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea
                  value={emailMessage}
                  onChange={(e) => setEmailMessage(e.target.value)}
                  rows={4}
                  className="w-full border border-gray-300 rounded-md py-2 px-3"
                />
              </div>
              <div className="flex items-center">
                <input type="checkbox" id="send-copy" className="mr-2" />
                <label htmlFor="send-copy" className="text-sm text-gray-700">
                  Send me a copy
                </label>
              </div>
            </div>
          )}

          {selectedMethod === "text" && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <input
                  type="tel"
                  placeholder="(555) 123-4567"
                  className="w-full border border-gray-300 rounded-md py-2 px-3"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea
                  defaultValue="Here's your quote from JRBOND1. Click the link to view: [QUOTE_LINK]"
                  onChange={(e) => {
                    /* Handle text change */
                  }}
                  rows={4}
                  className="w-full border border-gray-300 rounded-md py-2 px-3"
                />
              </div>
            </div>
          )}

          {selectedMethod === "link" && (
            <div className="space-y-4">
              <div className="bg-gray-100 p-4 rounded-md">
                <div className="text-sm text-gray-700 mb-2">Quote Link</div>
                <div className="flex">
                  <input
                    type="text"
                    value="https://thryv.com/biz/jrbond1/quote/q-12345"
                    readOnly
                    className="flex-1 border border-gray-300 rounded-l-md py-2 px-3 bg-white"
                  />
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-r-md hover:bg-blue-700">Copy</button>
                </div>
                <div className="mt-4">
                  <div className="text-sm text-gray-700 mb-2">Share via</div>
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
          )}

          {selectedMethod === "charge" && (
            <div className="space-y-4">
              <div className="bg-gray-100 p-4 rounded-md">
                <div className="text-center py-4">
                  <CreditCard size={48} className="mx-auto mb-2 text-gray-600" />
                  <div className="text-lg font-medium text-gray-800">No payment methods on file</div>
                  <div className="text-sm text-gray-600 mt-1">Add a payment method to charge this client</div>
                  <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
                    Add Payment Method
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
