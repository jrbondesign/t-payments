"use client"

import { useState, useEffect } from "react"
import { Search, ChevronLeft, ChevronRight } from "lucide-react"
import PageLayout from "@/components/page-layout"
import StatusBadge from "@/components/status-badge"
import CreateQuoteModal from "@/components/create-quote-modal"

export default function Quotes() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [editingQuote, setEditingQuote] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(10)
  const [searchQuery, setSearchQuery] = useState("")
  const [quotes, setQuotes] = useState([
    {
      id: "#298",
      contact: "Martin Calzoni",
      status: "Draft",
      created: "Today, 4:16 pm",
      quoteDate: "Apr 19 2025",
      amount: "$620.00",
      data: {
        quoteTitle: "Website Development Project",
        lineItems: [],
        notes: "Client requested responsive design",
        terms: "Net 30",
      },
    },
    {
      id: "#297",
      contact: "James Lipshutz",
      status: "Draft",
      created: "Apr 14 2025",
      quoteDate: "Apr 14 2025",
      amount: "$1,855.00",
      data: {
        quoteTitle: "Marketing Campaign",
        lineItems: [],
        notes: "Q2 marketing initiative",
        terms: "Net 15",
      },
    },
    {
      id: "#296",
      contact: "Kianna Vaccaro",
      status: "Sent",
      created: "Apr 14 2025",
      quoteDate: "Apr 14 2025",
      amount: "$1,000.00",
    },
    {
      id: "#295",
      contact: "Jaylon Workman",
      status: "Sent",
      created: "Apr 2 2025",
      quoteDate: "Mar 17 2025",
      amount: "$923.00",
    },
    {
      id: "#294",
      contact: "Maria Rhiel Madsen",
      status: "Viewed",
      created: "Mar 17 2025",
      quoteDate: "Apr 2 2025",
      amount: "$89.00",
    },
    {
      id: "#293",
      contact: "Cooper Aminoff",
      status: "Viewed",
      created: "Mar 16 2025",
      quoteDate: "Mar 16 2025",
      amount: "$420.00",
    },
    {
      id: "#292",
      contact: "Ryan Rosser",
      status: "Viewed",
      created: "Mar 16 2025",
      quoteDate: "Mar 3 2025",
      amount: "$2,220.00",
    },
    {
      id: "#291",
      contact: "Angel Rosser",
      status: "Accepted",
      created: "Mar 3 2025",
      quoteDate: "Mar 16 2025",
      amount: "$400.00",
    },
    {
      id: "#290",
      contact: "Davis Schleifer",
      status: "Accepted",
      created: "Feb 26 2025",
      quoteDate: "Feb 26 2025",
      amount: "$820.00",
    },
    {
      id: "#289",
      contact: "Erin Workman",
      status: "Accepted",
      created: "Feb 21 2025",
      quoteDate: "Feb 21 2025",
      amount: "$990.00",
    },
    // Additional rows for pagination
    {
      id: "#288",
      contact: "Sophia Chen",
      status: "Draft",
      created: "Feb 18 2025",
      quoteDate: "Mar 20 2025",
      amount: "$2,450.00",
    },
    {
      id: "#287",
      contact: "Marcus Johnson",
      status: "Sent",
      created: "Feb 15 2025",
      quoteDate: "Mar 17 2025",
      amount: "$780.00",
    },
    {
      id: "#286",
      contact: "Olivia Martinez",
      status: "Viewed",
      created: "Feb 12 2025",
      quoteDate: "Mar 14 2025",
      amount: "$1,250.00",
    },
    {
      id: "#285",
      contact: "Ethan Williams",
      status: "Accepted",
      created: "Feb 10 2025",
      quoteDate: "Mar 12 2025",
      amount: "$3,200.00",
    },
    {
      id: "#284",
      contact: "Isabella Brown",
      status: "Draft",
      created: "Feb 8 2025",
      quoteDate: "Mar 10 2025",
      amount: "$950.00",
    },
    {
      id: "#283",
      contact: "Noah Garcia",
      status: "Sent",
      created: "Feb 5 2025",
      quoteDate: "Mar 7 2025",
      amount: "$1,675.00",
    },
    {
      id: "#282",
      contact: "Emma Wilson",
      status: "Viewed",
      created: "Feb 3 2025",
      quoteDate: "Mar 5 2025",
      amount: "$2,100.00",
    },
    {
      id: "#281",
      contact: "Liam Anderson",
      status: "Accepted",
      created: "Jan 31 2025",
      quoteDate: "Mar 2 2025",
      amount: "$1,450.00",
    },
    {
      id: "#280",
      contact: "Ava Thomas",
      status: "Draft",
      created: "Jan 28 2025",
      quoteDate: "Feb 28 2025",
      amount: "$875.00",
    },
    {
      id: "#279",
      contact: "William Taylor",
      status: "Sent",
      created: "Jan 25 2025",
      quoteDate: "Feb 25 2025",
      amount: "$3,500.00",
    },
    {
      id: "#278",
      contact: "Mia Hernandez",
      status: "Viewed",
      created: "Jan 22 2025",
      quoteDate: "Feb 22 2025",
      amount: "$1,800.00",
    },
    {
      id: "#277",
      contact: "James Moore",
      status: "Accepted",
      created: "Jan 20 2025",
      quoteDate: "Feb 20 2025",
      amount: "$2,300.00",
    },
    {
      id: "#276",
      contact: "Charlotte Lee",
      status: "Draft",
      created: "Jan 18 2025",
      quoteDate: "Feb 18 2025",
      amount: "$1,150.00",
    },
    {
      id: "#275",
      contact: "Benjamin Walker",
      status: "Sent",
      created: "Jan 15 2025",
      quoteDate: "Feb 15 2025",
      amount: "$2,750.00",
    },
  ])

  // Filter quotes based on search query
  const filteredQuotes = quotes.filter((quote) => {
    if (!searchQuery) return true

    const searchLower = searchQuery.toLowerCase()
    return (
      quote.id.toLowerCase().includes(searchLower) ||
      quote.contact.toLowerCase().includes(searchLower) ||
      quote.status.toLowerCase().includes(searchLower) ||
      quote.created.toLowerCase().includes(searchLower) ||
      quote.quoteDate.toLowerCase().includes(searchLower) ||
      quote.amount.toLowerCase().includes(searchLower)
    )
  })

  // Calculate pagination
  const indexOfLastItem = currentPage * itemsPerPage
  const indexOfFirstItem = indexOfLastItem - itemsPerPage
  const currentItems = filteredQuotes.slice(indexOfFirstItem, indexOfLastItem)
  const totalPages = Math.ceil(filteredQuotes.length / itemsPerPage)

  // Change page
  const paginate = (pageNumber) => {
    if (pageNumber > 0 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber)
    }
  }

  // Reset to first page when search query changes
  useEffect(() => {
    setCurrentPage(1)
  }, [searchQuery])

  const handleOpenCreateModal = () => {
    setEditingQuote(null)
    setIsCreateModalOpen(true)
  }

  const handleCloseCreateModal = () => {
    setIsCreateModalOpen(false)
    setEditingQuote(null)
  }

  const handleQuoteCreated = (quoteData) => {
    if (editingQuote) {
      // Update existing quote
      setQuotes(quotes.map((quote) => (quote.id === editingQuote.id ? { ...quoteData, id: editingQuote.id } : quote)))
    } else {
      // Add new quote
      setQuotes([quoteData, ...quotes])
    }
  }

  const handleQuoteClick = (quote, index) => {
    // Only allow editing draft quotes or recent quotes (first 5)
    if (quote.status === "Draft" || index < 5) {
      setEditingQuote(quote)
      setIsCreateModalOpen(true)
    }
  }

  return (
    <PageLayout
      title="Quotes"
      section="quotes"
      count={filteredQuotes.length}
      buttonText="Add a quote"
      onButtonClick={handleOpenCreateModal}
    >
      {/* Search bar */}
      <div className="mb-4 relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search size={18} className="text-gray-400" />
        </div>
        <input
          type="text"
          placeholder="Search quotes by any field..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 pr-4 py-2 w-full border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>

      <div className="overflow-x-auto border border-gray-200 dark:border-gray-700 rounded-md">
        <table className="min-w-full table-fixed divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-800">
            <tr>
              <th
                scope="col"
                className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider w-24"
              >
                Quote
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider w-40"
              >
                Contact
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider w-28"
              >
                Status
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider w-32"
              >
                Created
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider w-32"
              >
                Quote date
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider w-28"
              >
                Amount
              </th>
              <th scope="col" className="relative px-4 py-3 w-10">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-800">
            {currentItems.length > 0 ? (
              currentItems.map((quote, index) => (
                <tr
                  key={index}
                  className={`hover:bg-gray-50 dark:hover:bg-gray-800 ${
                    index === 0 && quote.status === "Sent" ? "bg-blue-50 dark:bg-blue-900/20" : ""
                  } ${quote.status === "Draft" || index < 5 ? "cursor-pointer" : ""}`}
                  onClick={() => handleQuoteClick(quote, index)}
                >
                  <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-100 w-24">
                    {quote.id}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400 w-40">
                    {quote.contact}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap w-28">
                    <StatusBadge status={quote.status} />
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400 w-32">
                    {quote.created}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400 w-32">
                    {quote.quoteDate}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100 w-28">
                    {quote.amount}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-right text-sm font-medium w-10">
                    <button
                      className="text-gray-400 hover:text-gray-500 dark:text-gray-500 dark:hover:text-gray-400"
                      onClick={(e) => {
                        e.stopPropagation()
                        // Show more actions menu
                      }}
                    >
                      <svg
                        className="h-5 w-5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                      </svg>
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-gray-500 dark:text-gray-400">
                  {searchQuery ? "No quotes match your search" : "No quotes found"}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between mt-6">
        <div className="flex items-center space-x-2">
          <button
            onClick={() => paginate(currentPage - 1)}
            disabled={currentPage === 1}
            className={`px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-md text-sm flex items-center ${
              currentPage === 1
                ? "text-gray-400 dark:text-gray-600 cursor-not-allowed"
                : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
            }`}
          >
            <ChevronLeft size={16} className="mr-1" />
            Previous
          </button>

          {/* Page numbers */}
          <div className="hidden md:flex space-x-1">
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              // Logic to show pages around current page
              let pageNum
              if (totalPages <= 5) {
                pageNum = i + 1
              } else if (currentPage <= 3) {
                pageNum = i + 1
              } else if (currentPage >= totalPages - 2) {
                pageNum = totalPages - 4 + i
              } else {
                pageNum = currentPage - 2 + i
              }

              return (
                <button
                  key={i}
                  onClick={() => paginate(pageNum)}
                  className={`px-3 py-1 border rounded-md text-sm ${
                    currentPage === pageNum
                      ? "bg-blue-600 text-white border-blue-600"
                      : "border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                  }`}
                >
                  {pageNum}
                </button>
              )
            })}
          </div>

          <button
            onClick={() => paginate(currentPage + 1)}
            disabled={currentPage === totalPages || totalPages === 0}
            className={`px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-md text-sm flex items-center ${
              currentPage === totalPages || totalPages === 0
                ? "text-gray-400 dark:text-gray-600 cursor-not-allowed"
                : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
            }`}
          >
            Next
            <ChevronRight size={16} className="ml-1" />
          </button>
        </div>
        <div className="text-sm text-gray-700 dark:text-gray-300">
          Showing <span className="font-medium">{indexOfFirstItem + 1}</span> to{" "}
          <span className="font-medium">{Math.min(indexOfLastItem, filteredQuotes.length)}</span> of{" "}
          <span className="font-medium">{filteredQuotes.length}</span> quotes
        </div>
      </div>

      {/* Create/Edit Quote Modal */}
      {isCreateModalOpen && (
        <CreateQuoteModal
          isOpen={isCreateModalOpen}
          onClose={handleCloseCreateModal}
          onQuoteCreated={handleQuoteCreated}
          editQuote={editingQuote}
        />
      )}
    </PageLayout>
  )
}
