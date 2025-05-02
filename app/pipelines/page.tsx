"use client"

import PageLayout from "@/components/page-layout"

export default function Pipelines() {
  const pipelineStages = [
    {
      name: "Lead",
      cards: [
        { contact: "John Doe", amount: "$500", date: "Apr 19 2025" },
        { contact: "Sarah Smith", amount: "$1,200", date: "Apr 15 2025" },
        { contact: "Michael Johnson", amount: "$750", date: "Apr 10 2025" },
      ],
    },
    {
      name: "In Progress",
      cards: [
        { contact: "Emily Williams", amount: "$2,500", date: "Apr 5 2025" },
        { contact: "David Brown", amount: "$1,800", date: "Mar 28 2025" },
      ],
    },
    {
      name: "Closed",
      cards: [
        { contact: "Jessica Davis", amount: "$3,200", date: "Mar 20 2025" },
        { contact: "Robert Wilson", amount: "$950", date: "Mar 15 2025" },
        { contact: "Jennifer Taylor", amount: "$1,500", date: "Mar 10 2025" },
      ],
    },
  ]

  return (
    <PageLayout title="Pipelines" section="pipelines" buttonText="Add a pipeline">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {pipelineStages.map((stage, index) => (
          <div key={index} className="bg-gray-50 dark:bg-gray-700 rounded-md p-4">
            <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-4 flex justify-between items-center">
              {stage.name}
              <span className="text-sm text-gray-500 dark:text-gray-400 font-normal">{stage.cards.length}</span>
            </h2>
            <div className="space-y-3">
              {stage.cards.map((card, cardIndex) => (
                <div
                  key={cardIndex}
                  className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-md p-3 shadow-sm"
                >
                  <div className="font-medium text-gray-900 dark:text-gray-100">{card.contact}</div>
                  <div className="flex justify-between mt-2 text-sm">
                    <div className="text-gray-500 dark:text-gray-400">{card.date}</div>
                    <div className="font-medium text-gray-900 dark:text-gray-100">{card.amount}</div>
                  </div>
                </div>
              ))}
              <button className="w-full mt-2 py-2 border border-dashed border-gray-300 dark:border-gray-600 rounded-md text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-400 dark:hover:border-gray-500 text-sm">
                + Add card
              </button>
            </div>
          </div>
        ))}
      </div>
    </PageLayout>
  )
}
