"use client"

import { useState } from "react"
import { Trash2, Plus, Minus } from "lucide-react"
import type { CatalogItem } from "@/data/catalog-items"

interface LineItemProps {
  item: CatalogItem
  quantity: number
  onQuantityChange: (quantity: number) => void
  onRemove: () => void
  onDescriptionChange: (description: string) => void
  onPriceChange: (price: number) => void
}

export default function LineItem({
  item,
  quantity,
  onQuantityChange,
  onRemove,
  onDescriptionChange,
  onPriceChange,
}: LineItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [description, setDescription] = useState(item.description)
  const [price, setPrice] = useState(item.price)

  const handleDescriptionBlur = () => {
    setIsEditing(false)
    onDescriptionChange(description)
  }

  const handlePriceBlur = () => {
    onPriceChange(price)
  }

  const subtotal = quantity * price

  return (
    <div className="flex flex-col border-b border-gray-200 py-4">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="font-medium text-gray-800">{item.name}</div>
          {isEditing ? (
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              onBlur={handleDescriptionBlur}
              className="w-full mt-1 p-2 border border-gray-300 rounded-md text-sm"
              rows={2}
              autoFocus
            />
          ) : (
            <div
              className="text-sm text-gray-600 mt-1 cursor-pointer hover:bg-gray-50 p-1 rounded"
              onClick={() => setIsEditing(true)}
            >
              {description}
            </div>
          )}
          <div className="text-xs text-gray-500 mt-1">
            {item.type === "subscription" && `Billed ${item.billingCycle}`}
            {item.type === "product" && item.sku && `SKU: ${item.sku}`}
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center border border-gray-300 rounded-md">
            <button
              className="px-2 py-1 text-gray-500 hover:bg-gray-100"
              onClick={() => onQuantityChange(Math.max(1, quantity - 1))}
            >
              <Minus size={16} />
            </button>
            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => onQuantityChange(Number.parseInt(e.target.value) || 1)}
              className="w-12 text-center border-x border-gray-300 py-1"
            />
            <button
              className="px-2 py-1 text-gray-500 hover:bg-gray-100"
              onClick={() => onQuantityChange(quantity + 1)}
            >
              <Plus size={16} />
            </button>
          </div>
          <div className="w-24">
            <div className="flex items-center">
              <span className="text-gray-500 mr-1">$</span>
              <input
                type="number"
                min="0"
                step="0.01"
                value={price}
                onChange={(e) => setPrice(Number.parseFloat(e.target.value) || 0)}
                onBlur={handlePriceBlur}
                className="w-full border border-gray-300 rounded-md py-1 px-2"
              />
            </div>
          </div>
          <div className="w-24 text-right font-medium">${subtotal.toFixed(2)}</div>
          <button className="text-gray-400 hover:text-red-500" onClick={onRemove}>
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}
