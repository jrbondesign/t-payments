"use client"

import PageLayout from "@/components/page-layout"
import StatusBadge from "@/components/status-badge"

export default function PromoCodes() {
  const promoCodes = [
    { code: "FALL30%off", description: "30% off entire order", status: "Active", timesUsed: 14 },
    { code: "FALL20%off", description: "20% off entire order", status: "Inactive", timesUsed: 84 },
    { code: "MyGoldMembership", description: "30% off entire order", status: "Active", timesUsed: 19 },
    { code: "NEW15", description: "15% off entire order for new customers", status: "Active", timesUsed: 122 },
    { code: "WELCOME10", description: "10% off entire order for new members", status: "Active", timesUsed: 0 },
    { code: "SHOPPING200", description: "$200 off entire order", status: "Active", timesUsed: 0 },
    { code: "BLACKFRIDAY", description: "30% off entire order", status: "Inactive", timesUsed: 48 },
    { code: "SPRING CLEAN", description: "-", status: "Inactive", timesUsed: 99 },
    { code: "MYDISCOUNT", description: "-", status: "Active", timesUsed: 858 },
    { code: "30OFF", description: "30% off entire order", status: "Active", timesUsed: 357 },
    { code: "5OFF", description: "-", status: "Active", timesUsed: 21 },
    { code: "20OFF", description: "-", status: "Active", timesUsed: 36 },
  ]

  return (
    <PageLayout title="Promo codes" section="promo-codes" count={14} buttonText="Add a promo code">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-800">
            <tr>
              <th
                scope="col"
                className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
              >
                Promo code
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
              >
                Description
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
                Times used
              </th>
              <th scope="col" className="relative px-4 py-3">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-800">
            {promoCodes.map((promoCode, index) => (
              <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-100">
                  {promoCode.code}
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                  {promoCode.description}
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <StatusBadge status={promoCode.status} />
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                  {promoCode.timesUsed}
                </td>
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
          Showing <span className="font-medium">1</span> to <span className="font-medium">10</span> of{" "}
          <span className="font-medium">14</span> promo codes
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
