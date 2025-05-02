"use client"

import { useState, useEffect, useRef } from "react"
import { Trash2, Mail, Download, FileText, MoreHorizontal, Search, ChevronLeft, ChevronRight } from "lucide-react"
import PageLayout from "@/components/page-layout"
import StatusBadge from "@/components/status-badge"
import CreateInvoiceModal from "@/components/create-invoice-modal"

export default function Invoices() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [editingInvoice, setEditingInvoice] = useState(null)
  const [selectedInvoices, setSelectedInvoices] = useState<string[]>([])
  const [selectAll, setSelectAll] = useState(false)
  const [showActionsDropdown, setShowActionsDropdown] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(10)
  const [searchQuery, setSearchQuery] = useState("")
  const dropdownRef = useRef(null)
  const tableRef = useRef(null)
  const [invoices, setInvoices] = useState([
    {
      id: "#1304",
      contact: "Martin Calzoni",
      status: "Sent",
      created: "Apr 19 2025",
      due: "5 days past due",
      amount: "$1,855.00",
    },
    {
      id: "#1302",
      contact: "James Lipshutz",
      status: "Viewed",
      created: "Apr 14 2025",
      due: "4 days past due",
      amount: "$620.00",
    },
    {
      id: "#1301",
      contact: "Kianna Vaccaro",
      status: "Sent",
      created: "Apr 14 2025",
      due: "2 days past due",
      amount: "$2,220.00",
    },
    {
      id: "#1298",
      contact: "Jaylon Workman",
      status: "Draft",
      created: "Mar 17 2025",
      due: "Today",
      amount: "$1,000.00",
    },
    {
      id: "#1295",
      contact: "Maria Rhiel Madsen",
      status: "Viewed",
      created: "Apr 2 2025",
      due: "Mar 3 2025",
      amount: "$400.00",
    },
    {
      id: "#1293",
      contact: "Cooper Aminoff",
      status: "Draft",
      created: "Mar 16 2025",
      due: "Mar 16 2025",
      amount: "$923.00",
    },
    {
      id: "#1292",
      contact: "Ryan Rosser",
      status: "Viewed",
      created: "Mar 3 2025",
      due: "Mar 16 2025",
      amount: "$89.00",
    },
    {
      id: "#1291",
      contact: "Angel Rosser",
      status: "Paid",
      created: "Mar 16 2025",
      due: "Feb 14 2025",
      amount: "$420.00",
    },
    {
      id: "#1290",
      contact: "Davis Schleifer",
      status: "Paid",
      created: "Feb 26 2025",
      due: "Feb 14 2025",
      amount: "$1,897.00",
    },
    {
      id: "#1289",
      contact: "Erin Workman",
      status: "Paid",
      created: "Feb 21 2025",
      due: "Feb 14 2025",
      amount: "$1,897.00",
    },
    // Additional rows for pagination
    {
      id: "#1288",
      contact: "Sophia Chen",
      status: "Sent",
      created: "Feb 18 2025",
      due: "Mar 20 2025",
      amount: "$2,450.00",
    },
    {
      id: "#1287",
      contact: "Marcus Johnson",
      status: "Draft",
      created: "Feb 15 2025",
      due: "Mar 17 2025",
      amount: "$780.00",
    },
    {
      id: "#1286",
      contact: "Olivia Martinez",
      status: "Viewed",
      created: "Feb 12 2025",
      due: "Mar 14 2025",
      amount: "$1,250.00",
    },
    {
      id: "#1285",
      contact: "Ethan Williams",
      status: "Paid",
      created: "Feb 10 2025",
      due: "Mar 12 2025",
      amount: "$3,200.00",
    },
    {
      id: "#1284",
      contact: "Isabella Brown",
      status: "Sent",
      created: "Feb 8 2025",
      due: "Mar 10 2025",
      amount: "$950.00",
    },
    {
      id: "#1283",
      contact: "Noah Garcia",
      status: "Draft",
      created: "Feb 5 2025",
      due: "Mar 7 2025",
      amount: "$1,675.00",
    },
    {
      id: "#1282",
      contact: "Emma Wilson",
      status: "Viewed",
      created: "Feb 3 2025",
      due: "Mar 5 2025",
      amount: "$2,100.00",
    },
    {
      id: "#1281",
      contact: "Liam Anderson",
      status: "Paid",
      created: "Jan 31 2025",
      due: "Mar 2 2025",
      amount: "$1,450.00",
    },
    {
      id: "#1280",
      contact: "Ava Thomas",
      status: "Sent",
      created: "Jan 28 2025",
      due: "Feb 28 2025",
      amount: "$875.00",
    },
    {
      id: "#1279",
      contact: "William Taylor",
      status: "Draft",
      created: "Jan 25 2025",
      due: "Feb 25 2025",
      amount: "$3,500.00",
    },
    {
      id: "#1278",
      contact: "Mia Hernandez",
      status: "Viewed",
      created: "Jan 22 2025",
      due: "Feb 22 2025",
      amount: "$1,800.00",
    },
    {
      id: "#1277",
      contact: "James Moore",
      status: "Paid",
      created: "Jan 20 2025",
      due: "Feb 20 2025",
      amount: "$2,300.00",
    },
    {
      id: "#1276",
      contact: "Charlotte Lee",
      status: "Sent",
      created: "Jan 18 2025",
      due: "Feb 18 2025",
      amount: "$1,150.00",
    },
    {
      id: "#1275",
      contact: "Benjamin Walker",
      status: "Draft",
      created: "Jan 15 2025",
      due: "Feb 15 2025",
      amount: "$2,750.00",
    },
  ])

  // Filter invoices based on search query
  const filteredInvoices = invoices.filter((invoice) => {
    if (!searchQuery) return true

    const searchLower = searchQuery.toLowerCase()
    return (
      invoice.id.toLowerCase().includes(searchLower) ||
      invoice.contact.toLowerCase().includes(searchLower) ||
      invoice.status.toLowerCase().includes(searchLower) ||
      invoice.created.toLowerCase().includes(searchLower) ||
      invoice.due.toLowerCase().includes(searchLower) ||
      invoice.amount.toLowerCase().includes(searchLower)
    )
  })

  // Calculate pagination
  const indexOfLastItem = currentPage * itemsPerPage
  const indexOfFirstItem = indexOfLastItem - itemsPerPage
  const currentItems = filteredInvoices.slice(indexOfFirstItem, indexOfLastItem)
  const totalPages = Math.ceil(filteredInvoices.length / itemsPerPage)

  // Change page
  const paginate = (pageNumber) => {
    if (pageNumber > 0 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber)
      setSelectedInvoices([])
      setSelectAll(false)
    }
  }

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowActionsDropdown(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  // Reset to first page when search query changes
  useEffect(() => {
    setCurrentPage(1)
    setSelectedInvoices([])
    setSelectAll(false)
  }, [searchQuery])

  const handleOpenCreateModal = () => {
    setEditingInvoice(null)
    setIsCreateModalOpen(true)
  }

  const handleCloseCreateModal = () => {
    setIsCreateModalOpen(false)
    setEditingInvoice(null)
  }

  const handleInvoiceCreated = (invoiceData) => {
    if (editingInvoice) {
      // Update existing invoice
      setInvoices(
        invoices.map((invoice) =>
          invoice.id === editingInvoice.id ? { ...invoiceData, id: editingInvoice.id } : invoice,
        ),
      )
    } else {
      // Add new invoice
      setInvoices([invoiceData, ...invoices])
    }
  }

  const handleInvoiceClick = (invoice, index) => {
    // Only allow editing draft invoices or recent invoices (first 5)
    if (invoice.status === "Draft" || index < 5) {
      setEditingInvoice(invoice)
      setIsCreateModalOpen(true)
    }
  }

  const handleSelectInvoice = (e, invoiceId) => {
    e.stopPropagation()
    if (selectedInvoices.includes(invoiceId)) {
      setSelectedInvoices(selectedInvoices.filter((id) => id !== invoiceId))
    } else {
      setSelectedInvoices([...selectedInvoices, invoiceId])
    }
  }

  const handleSelectAll = (e) => {
    e.stopPropagation()
    if (selectAll) {
      setSelectedInvoices([])
    } else {
      setSelectedInvoices(currentItems.map((invoice) => invoice.id))
    }
    setSelectAll(!selectAll)
  }

  const handleClearSelection = (e) => {
    e.stopPropagation()
    setSelectedInvoices([])
    setSelectAll(false)
  }

  const handleDeleteSelected = () => {
    if (selectedInvoices.length === 0) return

    if (confirm(`Are you sure you want to delete ${selectedInvoices.length} invoice(s)?`)) {
      setInvoices(invoices.filter((invoice) => !selectedInvoices.includes(invoice.id)))
      setSelectedInvoices([])
      setSelectAll(false)
    }
    setShowActionsDropdown(false)
  }

  const handleEmailSelected = () => {
    if (selectedInvoices.length === 0) return
    alert(`Sending ${selectedInvoices.length} invoice(s) via email`)
    setShowActionsDropdown(false)
  }

  const handlePrintSelected = () => {
    if (selectedInvoices.length === 0) return
    alert(`Printing ${selectedInvoices.length} invoice(s)`)
    setShowActionsDropdown(false)
  }

  const handleDownloadPdf = () => {
    if (selectedInvoices.length === 0) return
    alert(`Downloading ${selectedInvoices.length} invoice(s) as PDF`)
    setShowActionsDropdown(false)
  }

  const handleArchiveSelected = () => {
    if (selectedInvoices.length === 0) return
    alert(`Archiving ${selectedInvoices.length} invoice(s)`)
    setShowActionsDropdown(false)
  }

  const handleMarkAsPaid = () => {
    if (selectedInvoices.length === 0) return
    alert(`Marking ${selectedInvoices.length} invoice(s) as paid`)
    setShowActionsDropdown(false)
  }

  const toggleActionsDropdown = (e) => {
    e.stopPropagation()
    setShowActionsDropdown(!showActionsDropdown)
  }

  return (
    <PageLayout
      title="Invoices"
      section="invoices"
      count={filteredInvoices.length}
      buttonText="Add an invoice"
      onButtonClick={handleOpenCreateModal}
      additionalHeaderContent={
        <button
          onClick={() => alert("Add a payment functionality would go here")}
          className="mr-4 text-blue-600 hover:text-blue-700"
        >
          Add a payment
        </button>
      }
    >
      {/* Summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-md px-4 py-2 text-sm">
          <div className="text-gray-500 dark:text-gray-400">All</div>
          <div className="text-gray-900 dark:text-gray-100 font-medium">$99,456</div>
        </div>
        <div className="bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-md px-4 py-2 text-sm">
          <div className="text-gray-500 dark:text-gray-400">Sent</div>
          <div className="text-gray-900 dark:text-gray-100 font-medium">$16,890</div>
        </div>
        <div className="bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-md px-4 py-2 text-sm">
          <div className="text-gray-500 dark:text-gray-400">Viewed</div>
          <div className="text-gray-900 dark:text-gray-100 font-medium">$14,231</div>
        </div>
        <div className="bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-md px-4 py-2 text-sm">
          <div className="text-gray-500 dark:text-gray-400">Unpaid</div>
          <div className="text-gray-900 dark:text-gray-100 font-medium">$9,720</div>
        </div>
      </div>

      {/* Search bar */}
      <div className="mb-4 relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search size={18} className="text-gray-400" />
        </div>
        <input
          type="text"
          placeholder="Search invoices by any field..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 pr-4 py-2 w-full border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>

      {/* Selection bar - only visible when items are selected */}
      <div className="mb-4">
        {selectedInvoices.length > 0 && (
          <div className="flex items-center justify-between w-full bg-white dark:bg-gray-900 p-1 border border-gray-200 dark:border-gray-700 rounded-md">
            <div className="flex items-center space-x-4">
              <div className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                {selectedInvoices.length} invoice{selectedInvoices.length > 1 ? "s" : ""} selected
              </div>

              <div className="flex items-center space-x-2 ml-4">
                <button
                  onClick={handleMarkAsPaid}
                  className="flex items-center px-3 py-1.5 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  <FileText size={16} className="mr-1.5" />
                  Mark as Paid
                </button>
                <button
                  onClick={handleEmailSelected}
                  className="flex items-center px-3 py-1.5 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  <Mail size={16} className="mr-1.5" />
                  Send Email
                </button>
                <div className="relative" ref={dropdownRef}>
                  <button
                    onClick={toggleActionsDropdown}
                    className="flex items-center px-3 py-1.5 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
                  >
                    <MoreHorizontal size={16} className="mr-1.5" />
                    More Actions
                  </button>
                  {showActionsDropdown && (
                    <div className="absolute left-0 mt-1 w-56 bg-white dark:bg-gray-800 shadow-lg rounded-md z-20 border border-gray-200 dark:border-gray-700">
                      <div className="py-1">
                        <div className="px-4 py-2 text-xs font-semibold text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-gray-700">
                          Invoice Actions
                        </div>
                        <button
                          onClick={handleDownloadPdf}
                          className="flex items-center w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 text-left"
                        >
                          <Download size={16} className="mr-2" />
                          Export as PDF
                        </button>
                        <button
                          onClick={() => alert("Generating report...")}
                          className="flex items-center w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 text-left"
                        >
                          <FileText size={16} className="mr-2" />
                          Generate Report
                        </button>
                        <button
                          onClick={() => alert("Marking as past due...")}
                          className="flex items-center w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 text-left"
                        >
                          <FileText size={16} className="mr-2" />
                          Mark as Past Due
                        </button>
                        <button
                          onClick={() => alert("Viewing history...")}
                          className="flex items-center w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 text-left"
                        >
                          <FileText size={16} className="mr-2" />
                          View History
                        </button>
                        <button
                          onClick={handleDeleteSelected}
                          className="flex items-center w-full px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 text-left"
                        >
                          <Trash2 size={16} className="mr-2" />
                          Delete Selected
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <button
              onClick={handleClearSelection}
              className="px-3 py-1.5 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              Deselect All
            </button>
          </div>
        )}
      </div>

      <div className="overflow-x-auto relative border border-gray-200 dark:border-gray-700 rounded-md">
        <table className="min-w-full table-fixed divide-y divide-gray-200 dark:divide-gray-700" ref={tableRef}>
          <thead className="bg-gray-50 dark:bg-gray-800">
            <tr>
              <th scope="col" className="px-4 py-3 w-10">
                <div className="flex items-center justify-center h-5">
                  <input
                    type="checkbox"
                    checked={selectAll}
                    onChange={handleSelectAll}
                    className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                </div>
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider w-24"
              >
                <div className="h-5 flex items-center">Invoice</div>
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider w-40"
              >
                <div className="h-5 flex items-center">Contact</div>
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider w-28"
              >
                <div className="h-5 flex items-center">Status</div>
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider w-32"
              >
                <div className="h-5 flex items-center">Created</div>
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider w-36"
              >
                <div className="h-5 flex items-center">Due</div>
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider w-28"
              >
                <div className="h-5 flex items-center">Amount</div>
              </th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-800">
            {currentItems.length > 0 ? (
              currentItems.map((invoice, index) => (
                <tr
                  key={index}
                  className={`hover:bg-gray-50 dark:hover:bg-gray-800 ${
                    selectedInvoices.includes(invoice.id) ? "bg-blue-50 dark:bg-blue-900/20" : ""
                  } ${invoice.status === "Draft" || index < 5 ? "cursor-pointer" : ""}`}
                  onClick={() => handleInvoiceClick(invoice, index)}
                >
                  <td className="px-4 py-3 whitespace-nowrap w-10" onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center justify-center">
                      <input
                        type="checkbox"
                        checked={selectedInvoices.includes(invoice.id)}
                        onChange={(e) => handleSelectInvoice(e, invoice.id)}
                        className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                    </div>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-100 w-24">
                    {invoice.id}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400 w-40">
                    {invoice.contact}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap w-28">
                    <StatusBadge status={invoice.status} />
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400 w-32">
                    {invoice.created}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400 w-36">
                    {invoice.due.includes("past due") ? (
                      <span className="text-red-500">{invoice.due}</span>
                    ) : (
                      invoice.due
                    )}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100 w-28">
                    {invoice.amount}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-gray-500 dark:text-gray-400">
                  {searchQuery ? "No invoices match your search" : "No invoices found"}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Table footer with total */}
      <div className="flex justify-end mt-4 mb-6 pr-4">
        <div className="text-sm">
          <span className="font-medium">Grand total:</span>{" "}
          <span className="font-bold">
            $
            {currentItems
              .reduce((sum, invoice) => sum + Number.parseFloat(invoice.amount.replace(/[$,]/g, "")), 0)
              .toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </span>
        </div>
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
          <span className="font-medium">{Math.min(indexOfLastItem, filteredInvoices.length)}</span> of{" "}
          <span className="font-medium">{filteredInvoices.length}</span> invoices
        </div>
      </div>

      {/* Create/Edit Invoice Modal */}
      {isCreateModalOpen && (
        <CreateInvoiceModal
          isOpen={isCreateModalOpen}
          onClose={handleCloseCreateModal}
          onInvoiceCreated={handleInvoiceCreated}
          editInvoice={editingInvoice}
        />
      )}
    </PageLayout>
  )
}
