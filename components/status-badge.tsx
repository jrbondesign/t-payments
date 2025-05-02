interface StatusBadgeProps {
  status: string
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  let bgColor = "bg-gray-100"
  let textColor = "text-gray-800"

  switch (status.toLowerCase()) {
    case "active":
    case "live":
    case "paid":
    case "accepted":
    case "invoiced":
      bgColor = "bg-green-100 dark:bg-green-900"
      textColor = "text-green-800 dark:text-green-300"
      break
    case "viewed":
      bgColor = "bg-purple-100 dark:bg-purple-900"
      textColor = "text-purple-800 dark:text-purple-300"
      break
    case "pending charge":
      bgColor = "bg-orange-100 dark:bg-orange-900"
      textColor = "text-orange-800 dark:text-orange-300"
      break
    case "sent":
      bgColor = "bg-blue-100 dark:bg-blue-900"
      textColor = "text-blue-800 dark:text-blue-300"
      break
    case "draft":
    case "inactive":
      bgColor = "bg-gray-100 dark:bg-gray-700"
      textColor = "text-gray-800 dark:text-gray-300"
      break
    case "refunded":
      bgColor = "bg-red-100 dark:bg-red-900"
      textColor = "text-red-800 dark:text-red-300"
      break
  }

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${bgColor} ${textColor}`}>
      {status}
    </span>
  )
}
