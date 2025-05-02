export type ItemType = "product" | "service" | "subscription"

export interface CatalogItem {
  id: string
  name: string
  description: string
  price: number
  type: ItemType
  unit?: string
  taxable: boolean
  sku?: string
  // For subscriptions
  billingCycle?: "monthly" | "quarterly" | "annually" | "weekly" | "daily"
}

export const catalogItems: CatalogItem[] = [
  // Physical Products
  {
    id: "prod-001",
    name: "Business Card Design (Premium)",
    description: "High-quality business card design with premium paper",
    price: 149.99,
    type: "product",
    unit: "box",
    taxable: true,
    sku: "BCD-001",
  },
  {
    id: "prod-002",
    name: "Logo Design Package",
    description: "Professional logo design with multiple revisions",
    price: 499.99,
    type: "product",
    taxable: true,
    sku: "LDP-001",
  },
  {
    id: "prod-003",
    name: "Marketing Brochure (100 copies)",
    description: "Full-color tri-fold marketing brochures",
    price: 299.99,
    type: "product",
    unit: "pack",
    taxable: true,
    sku: "MBR-001",
  },

  // Services
  {
    id: "serv-001",
    name: "Business Consultation (1 hour)",
    description: "One-on-one business strategy consultation",
    price: 150.0,
    type: "service",
    unit: "hour",
    taxable: false,
  },
  {
    id: "serv-002",
    name: "Website SEO Audit",
    description: "Comprehensive SEO audit with recommendations",
    price: 350.0,
    type: "service",
    taxable: false,
  },
  {
    id: "serv-003",
    name: "Social Media Setup",
    description: "Setup and optimization of social media profiles",
    price: 250.0,
    type: "service",
    taxable: false,
  },

  // Subscriptions
  {
    id: "sub-001",
    name: "Website Maintenance",
    description: "Regular updates, security patches, and content management",
    price: 99.99,
    type: "subscription",
    billingCycle: "monthly",
    taxable: false,
  },
  {
    id: "sub-002",
    name: "Social Media Management",
    description: "Regular posting, engagement, and analytics reporting",
    price: 299.99,
    type: "subscription",
    billingCycle: "monthly",
    taxable: false,
  },
  {
    id: "sub-003",
    name: "Email Marketing",
    description: "Regular email campaigns and newsletter management",
    price: 149.99,
    type: "subscription",
    billingCycle: "monthly",
    taxable: false,
  },
]
