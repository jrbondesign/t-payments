"use client"

import PageLayout from "@/components/page-layout"

export default function Products() {
  const products = [
    {
      name: "1 hour Business Consultation",
      description: "Product description",
      created: "Feb 14 2025",
      salesTax: "8.25%",
      price: "$160.00",
    },
    {
      name: "Advanced small business assessment",
      description: "Product description",
      created: "Feb 14 2025",
      salesTax: "8.25%",
      price: "$160.00",
    },
    {
      name: "Legal consult",
      description: "Product description",
      created: "Feb 14 2025",
      salesTax: "8.25%",
      price: "$160.00",
    },
    {
      name: "E-book (Small Business in a book)",
      description: "Product description",
      created: "Feb 14 2025",
      salesTax: "8.25%",
      price: "$160.00",
    },
    {
      name: "E-book (Work smarter not harder)",
      description: "Product description",
      created: "Feb 14 2025",
      salesTax: "8.25%",
      price: "$160.00",
    },
    {
      name: "E-book (The best of the best)",
      description: "Product description",
      created: "Feb 14 2025",
      salesTax: "8.25%",
      price: "$160.00",
    },
    {
      name: "Content subscription",
      description: "Product description",
      created: "Feb 14 2025",
      salesTax: "8.25%",
      price: "$160.00",
    },
    {
      name: "Monthly small biz review",
      description: "Product description",
      created: "Feb 14 2025",
      salesTax: "8.25%",
      price: "$160.00",
    },
    {
      name: "Corporate trust setup",
      description: "Product description",
      created: "Feb 14 2025",
      salesTax: "8.25%",
      price: "$160.00",
    },
    {
      name: "Sample product",
      description: "Product description",
      created: "Feb 14 2025",
      salesTax: "8.25%",
      price: "$160.00",
    },
  ]

  return (
    <PageLayout title="Products" section="products" count={97} buttonText="Add a product">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-800">
            <tr>
              <th
                scope="col"
                className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
              >
                Product name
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
                Created
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
              >
                Sales tax
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
              >
                Price
              </th>
              <th scope="col" className="relative px-4 py-3">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-800">
            {products.map((product, index) => (
              <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-100">
                  {product.name}
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                  {product.description}
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                  {product.created}
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                  {product.salesTax}
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100">
                  {product.price}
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
          <span className="font-medium">97</span> products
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
