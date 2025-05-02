"use client"

import PageLayout from "@/components/page-layout"
import StatusBadge from "@/components/status-badge"

export default function Payments() {
  const payments = [
    {
      id: "#7",
      contact: "Jane Doh",
      status: "Active",
      created: "Oct 20, 2024",
      endDate: "-",
      frequency: "One-time",
      amount: "$150.00",
    },
    {
      id: "#5",
      contact: "John Doe",
      status: "Active",
      created: "Sep 24, 2024",
      endDate: "-",
      frequency: "One-time",
      amount: "$4,567.89",
    },
    {
      id: "#3",
      contact: "Emily Weismann",
      status: "Active",
      pendingCharge: true,
      created: "Mar 2, 2024",
      endDate: "Never",
      frequency: "Monthly",
      amount: "$162.90",
    },
    {
      id: "#1",
      contact: "John Doe",
      status: "Active",
      created: "Apr 8, 2024",
      endDate: "Never",
      frequency: "Daily",
      amount: "$601.13",
    },
    {
      id: "#1",
      contact: "Tiana Botosh",
      status: "Active",
      created: "Feb 10, 2024",
      endDate: "Jan 27, 2032",
      frequency: "Yearly",
      amount: "$490.51",
    },
    {
      id: "#1",
      contact: "Jocelyn Franci",
      status: "Active",
      created: "Nov 17, 2024",
      endDate: "May 28, 2028",
      frequency: "One-time",
      amount: "$446.61",
    },
    {
      id: "#1",
      contact: "Justin Vaccaro",
      status: "Active",
      created: "May 31, 2024",
      endDate: "Never",
      frequency: "Monthly",
      amount: "$202.87",
    },
    {
      id: "#1",
      contact: "Makenna Press",
      status: "Active",
      created: "Jun 30, 2024",
      endDate: "Never",
      frequency: "One-time",
      amount: "$943.65",
    },
    {
      id: "#1",
      contact: "Martin Baptista",
      status: "Active",
      created: "Nov 17, 2024",
      endDate: "Dec 23, 2028",
      frequency: "Daily",
      amount: "$105.55",
    },
    {
      id: "#1",
      contact: "Adison Levin",
      status: "Active",
      created: "Jan 4, 2034",
      endDate: "Never",
      frequency: "One-time",
      amount: "$486.27",
    },
  ]

  return (
    <PageLayout title="Payments" section="payments" count={72} buttonText="Add a payment">
      {/* Tabs */}
      <div className="border-b border-gray-200 dark:border-gray-700 mb-6">
        <nav className="-mb-px flex space-x-8">
          <a href="#" className="border-b-2 border-orange-500 text-orange-500 py-2 px-1 text-sm font-medium">
            All payments
          </a>
          <a
            href="#"
            className="border-b-2 border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 py-2 px-1 text-sm font-medium"
          >
            Recurring payments
          </a>
          <a
            href="#"
            className="border-b-2 border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 py-2 px-1 text-sm font-medium"
          >
            One-time payments
          </a>
        </nav>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-800">
            <tr>
              <th
                scope="col"
                className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
              >
                Payment
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
              >
                Contact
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
                Date created
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
              >
                End date
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
              >
                Frequency
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
              >
                Amount
              </th>
              <th scope="col" className="relative px-4 py-3">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-800">
            {payments.map((payment, index) => (
              <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-100">
                  {payment.id}
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                  {payment.contact}
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <div>
                    <StatusBadge status={payment.status} />
                    {payment.pendingCharge && (
                      <div className="mt-1 text-xs text-orange-500 flex items-center">
                        <svg
                          className="h-3 w-3 mr-1"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                          ></path>
                        </svg>
                        Pending charge
                      </div>
                    )}
                  </div>
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                  {payment.created}
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                  {payment.endDate}
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                  {payment.frequency}
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100">
                  {payment.amount}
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
          <span className="font-medium">72</span> payments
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
