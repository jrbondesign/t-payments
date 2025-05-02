"use client"

import PageLayout from "@/components/page-layout"

export default function SalesSettings() {
  return (
    <PageLayout title="Sales settings" section="sales-settings" buttonText="Save settings">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white dark:bg-gray-800 shadow-sm rounded-lg p-6 border border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-4">General Settings</h2>

          <div className="space-y-6">
            <div>
              <label htmlFor="currency" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Currency
              </label>
              <select
                id="currency"
                className="w-full border border-gray-300 dark:border-gray-600 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-gray-200"
              >
                <option value="USD">USD - US Dollar</option>
                <option value="EUR">EUR - Euro</option>
                <option value="GBP">GBP - British Pound</option>
                <option value="CAD">CAD - Canadian Dollar</option>
                <option value="AUD">AUD - Australian Dollar</option>
              </select>
            </div>

            <div>
              <label htmlFor="tax-rate" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Default Tax Rate
              </label>
              <input
                type="text"
                id="tax-rate"
                defaultValue="8.25%"
                className="w-full border border-gray-300 dark:border-gray-600 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-gray-200"
              />
            </div>

            <div>
              <label
                htmlFor="invoice-prefix"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
              >
                Invoice Prefix
              </label>
              <input
                type="text"
                id="invoice-prefix"
                defaultValue="INV-"
                className="w-full border border-gray-300 dark:border-gray-600 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-gray-200"
              />
            </div>

            <div>
              <label htmlFor="quote-prefix" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Quote Prefix
              </label>
              <input
                type="text"
                id="quote-prefix"
                defaultValue="QUO-"
                className="w-full border border-gray-300 dark:border-gray-600 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-gray-200"
              />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 shadow-sm rounded-lg p-6 border border-gray-200 dark:border-gray-700 mt-6">
          <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-4">Payment Settings</h2>

          <div className="space-y-6">
            <div>
              <label
                htmlFor="payment-terms"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
              >
                Default Payment Terms
              </label>
              <select
                id="payment-terms"
                className="w-full border border-gray-300 dark:border-gray-600 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-gray-200"
              >
                <option value="due-on-receipt">Due on Receipt</option>
                <option value="net-15">Net 15</option>
                <option value="net-30">Net 30</option>
                <option value="net-60">Net 60</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="payment-methods"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
              >
                Accepted Payment Methods
              </label>
              <div className="space-y-2">
                <div className="flex items-center">
                  <input
                    id="credit-card"
                    type="checkbox"
                    defaultChecked
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label htmlFor="credit-card" className="ml-2 block text-sm text-gray-700 dark:text-gray-300">
                    Credit Card
                  </label>
                </div>
                <div className="flex items-center">
                  <input
                    id="bank-transfer"
                    type="checkbox"
                    defaultChecked
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label htmlFor="bank-transfer" className="ml-2 block text-sm text-gray-700 dark:text-gray-300">
                    Bank Transfer
                  </label>
                </div>
                <div className="flex items-center">
                  <input
                    id="paypal"
                    type="checkbox"
                    defaultChecked
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label htmlFor="paypal" className="ml-2 block text-sm text-gray-700 dark:text-gray-300">
                    PayPal
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  )
}
