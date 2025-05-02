"use client"

import PageLayout from "@/components/page-layout"
import StatusBadge from "@/components/status-badge"

export default function CheckoutForms() {
  const forms = [
    { name: "Checkout Form Name", status: "Live", total: "$620.00" },
    { name: "Checkout Form Name", status: "Live", total: "$1,855.00" },
    { name: "Checkout Form Name", status: "Live", total: "$1,000.00" },
    { name: "Checkout Form Name", status: "Live", total: "$923.00" },
    { name: "Checkout Form Name", status: "Live", total: "$89.00" },
    { name: "Checkout Form Name", status: "Live", total: "$420.00" },
    { name: "Checkout Form Name", status: "Live", total: "$2,220.00" },
    { name: "Checkout Form Name", status: "Draft", total: "$400.00" },
    { name: "Checkout Form Name", status: "Draft", total: "$820.00" },
    { name: "Checkout Form Name", status: "Draft", total: "$990.00" },
    { name: "Checkout Form Name", status: "Draft", total: "$9.99" },
    { name: "Checkout Form Name", status: "Draft", total: "$0.00" },
    { name: "Checkout Form Name", status: "Draft", total: "$0.00" },
    { name: "Checkout Form Name", status: "Draft", total: "$00.00" },
  ]

  return (
    <PageLayout title="Checkout forms" section="checkout-forms" count={14} buttonText="Add a checkout form">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-800">
            <tr>
              <th
                scope="col"
                className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
              >
                Form name
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
              >
                Status
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
              >
                Total
              </th>
              <th scope="col" className="relative px-4 py-3">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-800">
            {forms.map((form, index) => (
              <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-100">
                  {form.name}
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <StatusBadge status={form.status} />
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100">{form.total}</td>
                <td className="px-4 py-3 whitespace-nowrap text-right text-sm font-medium">
                  <button className="text-gray-400 hover:text-gray-500 dark:text-gray-500 dark:hover:text-gray-400">
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                    </svg>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between mt-6">
        <div className="text-sm text-gray-700 dark:text-gray-300">
          Showing <span className="font-medium">1</span> to <span className="font-medium">14</span> of{" "}
          <span className="font-medium">14</span> checkout forms
        </div>
        <div className="flex space-x-2">
          <button className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-md text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700">
            Previous
          </button>
          <button className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-md text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700">
            Next
          </button>
        </div>
      </div>
    </PageLayout>
  )
}
