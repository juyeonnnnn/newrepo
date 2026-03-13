import { createClient } from "@/lib/supabase/server" // to initialize server and client in /lib/supabase folder
import { Property, PropertyFilters } from "../../type/property"

// Domain / File: services/dorms/dormActions.ts
// Purpose: Retrieve dorm list summary for gallery display.
// Inputs: None or PropertyFilters
// Returns: Array<DormSummary>; the function returns all dorm listings (up to the limit) if no filter arguments are passed.
// Notes / Validation / Permissions: Authenticated users only; throws error if query fails
// Example usage:
// const dorms = await getDormListings({
//    minPrice: 3000,
//    maxPrice: 8000,
//    propertyType: "private",
//    status: "available"
// })
// const dorms = await getDormListings()

export async function getDormListings(
  filters: PropertyFilters = {}
): Promise<Property[]> {

  const supabase = await createClient()

  let query = supabase
    .from("dormitories")
    .select(`
      property_id,
      property_name,
      property_type,
      status,
      description,
      price_range,
      address,
      longitude,
      latitude
    `)

  if (filters.minPrice !== undefined) {
    query = query.gte("price_range", filters.minPrice)
  }

  if (filters.maxPrice !== undefined) {
    query = query.lte("price_range", filters.maxPrice)
  }

  if (filters.propertyType) {
    query = query.eq("property_type", filters.propertyType)
  }

  if (filters.status) {
    query = query.eq("status", filters.status)
  }

  const { data, error } = await query.limit(50)

  if (error) {
    console.error(error)
    throw new Error("Failed to fetch dorm listings")
  }

  return (data ?? []) as Property[]
}

// Domain / File: services/dorms/dormActions.ts
// Purpose: Search dorms by name, description, or address.
// Inputs: query: string – search keyword
// Returns: Array<DormSummary>
// Notes / Validation / Permissions: Authenticated users only; throws error if query fails
// Example usage:
// const results = await searchDorms("Quezon City")

export async function searchDorms(query: string): Promise<Property[]> {

  const supabase = await createClient()

  if (!query.trim()) return []

  const searchTerm = `%${query.trim()}%`

  const { data, error } = await supabase
    .from("dormitories")
    .select(`
      property_id,
      property_name,
      property_type,
      status,
      description,
      price_range,
      address,
      longitude,
      latitude
    `)
    .or(
      `property_name.ilike.${searchTerm},description.ilike.${searchTerm},address.ilike.${searchTerm}`
    )
    .limit(10)

  if (error) {
    console.error(error)
    throw new Error("Search failed")
  }

  return (data ?? []) as Property[]
}