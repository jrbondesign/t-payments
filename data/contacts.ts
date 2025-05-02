export interface Contact {
  id: string
  name: string
  email: string
  phone: string
  company?: string
  address?: {
    street: string
    city: string
    state: string
    zip: string
    country: string
  }
}

export const contacts: Contact[] = [
  {
    id: "contact-001",
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "(555) 123-4567",
    company: "Acme Inc.",
    address: {
      street: "123 Main St",
      city: "Anytown",
      state: "CA",
      zip: "90210",
      country: "USA",
    },
  },
  {
    id: "contact-002",
    name: "Jane Smith",
    email: "jane.smith@example.com",
    phone: "(555) 987-6543",
    company: "XYZ Corp",
    address: {
      street: "456 Oak Ave",
      city: "Somewhere",
      state: "NY",
      zip: "10001",
      country: "USA",
    },
  },
  {
    id: "contact-003",
    name: "Robert Johnson",
    email: "robert.johnson@example.com",
    phone: "(555) 456-7890",
    company: "Johnson & Associates",
    address: {
      street: "789 Pine Rd",
      city: "Elsewhere",
      state: "TX",
      zip: "75001",
      country: "USA",
    },
  },
  {
    id: "contact-004",
    name: "Sarah Williams",
    email: "sarah.williams@example.com",
    phone: "(555) 234-5678",
    company: "Williams Consulting",
    address: {
      street: "321 Elm St",
      city: "Nowhere",
      state: "FL",
      zip: "33101",
      country: "USA",
    },
  },
  {
    id: "contact-005",
    name: "Michael Brown",
    email: "michael.brown@example.com",
    phone: "(555) 876-5432",
    company: "Brown Enterprises",
    address: {
      street: "654 Maple Dr",
      city: "Someplace",
      state: "WA",
      zip: "98101",
      country: "USA",
    },
  },
]
