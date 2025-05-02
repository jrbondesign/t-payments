"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { ArrowUpRight, ArrowDownRight, TrendingUp, DollarSign, Users, BarChart3 } from "lucide-react"
import PageLayout from "@/components/page-layout"

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 100, damping: 15 },
  },
}

// Monthly data for charts
const monthlyData = [
  { month: "Jan", revenue: 5200, customers: 120 },
  { month: "Feb", revenue: 6100, customers: 145 },
  { month: "Mar", revenue: 4800, customers: 115 },
  { month: "Apr", revenue: 5500, customers: 130 },
  { month: "May", revenue: 7200, customers: 160 },
  { month: "Jun", revenue: 8500, customers: 185 },
]

// Revenue by category data
const revenueByCategory = [
  { category: "Products", amount: 42500, color: "bg-purple-500", percentage: 45 },
  { category: "Services", amount: 31500, color: "bg-pink-500", percentage: 33 },
  { category: "Subscriptions", amount: 21000, color: "bg-yellow-500", percentage: 22 },
]

// Top selling products data
const topSellingProducts = [
  { name: "Premium Subscription", sales: 145, revenue: 14500 },
  { name: "Basic Service Package", sales: 98, revenue: 9800 },
  { name: "Pro Consultation", sales: 76, revenue: 15200 },
  { name: "Starter Kit", sales: 65, revenue: 6500 },
]

export default function Overview() {
  const [mounted, setMounted] = useState(false)

  // Ensure animations only run after component is mounted (for SSR compatibility)
  useEffect(() => {
    setMounted(true)
  }, [])

  // Format currency
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(value)
  }

  // Calculate the highest value for the chart scaling
  const maxRevenue = Math.max(...monthlyData.map((item) => item.revenue))

  return (
    <PageLayout title="Sales overview" section="sales" buttonText="Add a new">
      {mounted && (
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-8">
          {/* KPI Cards */}
          <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Total Revenue Card */}
            <motion.div
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700"
            >
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-lg font-medium text-gray-700 dark:text-gray-300">Total Revenue</h2>
                <span className="p-2 bg-green-100 dark:bg-green-900/30 rounded-full">
                  <DollarSign className="h-5 w-5 text-green-600 dark:text-green-400" />
                </span>
              </div>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">$95,000</p>
                  <div className="flex items-center mt-1 text-sm">
                    <span className="flex items-center text-green-600 dark:text-green-400 font-medium">
                      <ArrowUpRight className="h-4 w-4 mr-1" />
                      15.3%
                    </span>
                    <span className="text-gray-500 dark:text-gray-400 ml-2">vs last month</span>
                  </div>
                </div>

                {/* Mini Sparkline */}
                <div className="h-16 flex items-end space-x-1">
                  {[35, 45, 30, 40, 50, 60].map((height, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${height}%` }}
                      transition={{ delay: 0.3 + i * 0.1, duration: 0.5, type: "spring" }}
                      className="w-2 bg-green-200 dark:bg-green-700 rounded-t"
                    />
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Growth Rate Card */}
            <motion.div
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700"
            >
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-lg font-medium text-gray-700 dark:text-gray-300">Growth Rate</h2>
                <span className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-full">
                  <TrendingUp className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                </span>
              </div>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">23.5%</p>
                  <div className="flex items-center mt-1 text-sm">
                    <span className="flex items-center text-red-600 dark:text-red-400 font-medium">
                      <ArrowDownRight className="h-4 w-4 mr-1" />
                      2.1%
                    </span>
                    <span className="text-gray-500 dark:text-gray-400 ml-2">vs last quarter</span>
                  </div>
                </div>

                {/* Circular Progress */}
                <div className="relative h-16 w-16">
                  <svg className="w-full h-full" viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke="#E2E8F0"
                      strokeWidth="10"
                      className="dark:stroke-gray-700"
                    />
                    <motion.circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke="#3B82F6"
                      strokeWidth="10"
                      strokeDasharray="251.2"
                      initial={{ strokeDashoffset: 251.2 }}
                      animate={{ strokeDashoffset: 251.2 * (1 - 0.235) }}
                      transition={{ delay: 0.5, duration: 1.5, ease: "easeOut" }}
                      strokeLinecap="round"
                      className="dark:stroke-blue-500"
                      transform="rotate(-90 50 50)"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center text-xs font-medium text-blue-600 dark:text-blue-400">
                    23.5%
                  </div>
                </div>
              </div>
            </motion.div>

            {/* New Customers Card */}
            <motion.div
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700"
            >
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-lg font-medium text-gray-700 dark:text-gray-300">New Customers</h2>
                <span className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-full">
                  <Users className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                </span>
              </div>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">185</p>
                  <div className="flex items-center mt-1 text-sm">
                    <span className="flex items-center text-green-600 dark:text-green-400 font-medium">
                      <ArrowUpRight className="h-4 w-4 mr-1" />
                      12.8%
                    </span>
                    <span className="text-gray-500 dark:text-gray-400 ml-2">vs last month</span>
                  </div>
                </div>

                {/* User Icons */}
                <div className="flex -space-x-2">
                  {["bg-red-400", "bg-blue-400", "bg-green-400", "bg-yellow-400", "bg-purple-400"].map((color, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0, x: 20 }}
                      animate={{ scale: 1, x: 0 }}
                      transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                      className={`${color} h-8 w-8 rounded-full border-2 border-white dark:border-gray-800 flex items-center justify-center text-xs text-white font-medium`}
                    >
                      {["JD", "AM", "TS", "RK", "+"][i]}
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Monthly Revenue Chart */}
          <motion.div
            variants={itemVariants}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">Monthly Revenue</h2>
              <div className="flex space-x-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300">
                  <span className="w-2 h-2 mr-1 rounded-full bg-blue-500"></span>
                  Revenue
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300">
                  <span className="w-2 h-2 mr-1 rounded-full bg-purple-500"></span>
                  Customers
                </span>
              </div>
            </div>

            <div className="h-64 relative">
              {/* Y-axis labels */}
              <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-gray-500 dark:text-gray-400 py-2">
                <span>$10k</span>
                <span>$7.5k</span>
                <span>$5k</span>
                <span>$2.5k</span>
                <span>$0</span>
              </div>

              {/* Chart grid */}
              <div className="absolute left-8 right-0 top-0 h-full">
                {[0, 1, 2, 3, 4].map((i) => (
                  <div key={i} className="border-b border-gray-200 dark:border-gray-700 h-1/5 w-full" />
                ))}
              </div>

              {/* Chart bars */}
              <div className="absolute left-12 right-4 top-2 bottom-8 flex justify-between items-end">
                {monthlyData.map((item, index) => (
                  <div key={index} className="flex flex-col items-center space-y-2 w-1/6">
                    {/* Revenue bar */}
                    <motion.div
                      className="w-12 bg-blue-500 dark:bg-blue-600 rounded-t-md relative group"
                      initial={{ height: 0 }}
                      animate={{ height: `${(item.revenue / maxRevenue) * 100}%` }}
                      transition={{ delay: 0.5 + index * 0.1, duration: 0.8, type: "spring" }}
                    >
                      {/* Tooltip */}
                      <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs rounded py-1 px-2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                        {formatCurrency(item.revenue)}
                      </div>
                    </motion.div>

                    {/* Customer dot */}
                    <motion.div
                      className="absolute"
                      style={{
                        bottom: `${(item.customers / 200) * 100}%`,
                        left: `calc(${index * (100 / 6)}% + 6px + 1rem)`,
                      }}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 1 + index * 0.1, duration: 0.5 }}
                    >
                      <div className="h-3 w-3 bg-purple-500 rounded-full relative group">
                        <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs rounded py-1 px-2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                          {item.customers} customers
                        </div>
                      </div>
                    </motion.div>
                  </div>
                ))}
              </div>

              {/* X-axis labels */}
              <div className="absolute left-12 right-4 bottom-0 flex justify-between text-xs text-gray-500 dark:text-gray-400">
                {monthlyData.map((item, index) => (
                  <div key={index} className="w-1/6 text-center">
                    {item.month}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Bottom Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Revenue Distribution */}
            <motion.div
              variants={itemVariants}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700"
            >
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">Revenue Distribution</h2>

              <div className="flex space-x-8">
                {/* Donut Chart */}
                <div className="relative w-40 h-40">
                  <svg className="w-full h-full" viewBox="0 0 100 100">
                    {revenueByCategory.map((category, index) => {
                      // Calculate the segment positions
                      const cumulativePercentage = revenueByCategory
                        .slice(0, index)
                        .reduce((sum, cat) => sum + cat.percentage, 0)

                      const startAngle = (cumulativePercentage / 100) * 360
                      const endAngle = ((cumulativePercentage + category.percentage) / 100) * 360

                      // Convert angles to radians and calculate path
                      const startRad = (startAngle - 90) * (Math.PI / 180)
                      const endRad = (endAngle - 90) * (Math.PI / 180)

                      const x1 = 50 + 40 * Math.cos(startRad)
                      const y1 = 50 + 40 * Math.sin(startRad)
                      const x2 = 50 + 40 * Math.cos(endRad)
                      const y2 = 50 + 40 * Math.sin(endRad)

                      // Determine if the arc should be drawn as a large arc
                      const largeArcFlag = category.percentage > 50 ? 1 : 0

                      // Create the SVG path
                      const path = [`M 50 50`, `L ${x1} ${y1}`, `A 40 40 0 ${largeArcFlag} 1 ${x2} ${y2}`, `Z`].join(
                        " ",
                      )

                      return (
                        <motion.path
                          key={index}
                          d={path}
                          fill={category.color.replace("bg-", "var(--")}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.5 + index * 0.2, duration: 0.8 }}
                          className={category.color.replace("bg-", "fill-")}
                        />
                      )
                    })}
                    {/* Inner circle for donut effect */}
                    <circle cx="50" cy="50" r="25" fill="white" className="dark:fill-gray-800" />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">$95k</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Total</p>
                    </div>
                  </div>
                </div>

                {/* Legend */}
                <div className="flex flex-col justify-center space-y-4">
                  {revenueByCategory.map((category, index) => (
                    <motion.div
                      key={index}
                      className="flex items-center"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.8 + index * 0.1, duration: 0.5 }}
                    >
                      <div className={`w-3 h-3 ${category.color} rounded-full mr-2`}></div>
                      <div className="flex justify-between w-full">
                        <span className="text-sm text-gray-700 dark:text-gray-300">{category.category}</span>
                        <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                          {formatCurrency(category.amount)}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Top Selling Products */}
            <motion.div
              variants={itemVariants}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">Top Selling Products</h2>
                <BarChart3 className="h-5 w-5 text-gray-400" />
              </div>

              <div className="space-y-4">
                {topSellingProducts.map((product, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                  >
                    <div className="mr-4 flex-shrink-0">
                      <div
                        className={`h-10 w-10 rounded-lg bg-gradient-to-br ${
                          index === 0
                            ? "from-purple-400 to-purple-600"
                            : index === 1
                              ? "from-blue-400 to-blue-600"
                              : index === 2
                                ? "from-pink-400 to-pink-600"
                                : "from-yellow-400 to-yellow-600"
                        } flex items-center justify-center text-white font-bold`}
                      >
                        #{index + 1}
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{product.name}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{product.sales} sales</p>
                    </div>
                    <div className="ml-2">
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">
                        {formatCurrency(product.revenue)}
                      </p>
                      <div className="w-full h-1 bg-gray-200 dark:bg-gray-700 rounded-full mt-1">
                        <motion.div
                          className={`h-full rounded-full ${
                            index === 0
                              ? "bg-purple-500"
                              : index === 1
                                ? "bg-blue-500"
                                : index === 2
                                  ? "bg-pink-500"
                                  : "bg-yellow-500"
                          }`}
                          style={{ width: `${(product.revenue / 15200) * 100}%` }}
                          initial={{ width: 0 }}
                          animate={{ width: `${(product.revenue / 15200) * 100}%` }}
                          transition={{ delay: 0.8 + index * 0.1, duration: 0.8 }}
                        />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </PageLayout>
  )
}
