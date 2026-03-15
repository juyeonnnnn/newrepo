import { supabaseServer } from "@/lib/supabase/server" // to initialize server and client in /lib/supabase folder
import { supabase } from "../../utils/supabase"
import { Property, PropertyFilters } from "../../type/property"

/**
 * Retrieve dorm/property listings with optional filters
 */

// Domain / File: services/dorms/dormActions.ts
// Purpose: Retrieve dorm list summary for gallery display.
// Inputs: None or PropertyFilters
// Returns: Array<DormSummary>; the function returns all dorm listings (up to the limit) if no filter arguments are passed.
// Notes / Validation / Permissions: Authenticated users only; throws error if query fails
// Example usage:
// const filtered_dorms = getDormListings({
// minPrice: 2000,
// maxPrice: 8000,
// propertyType: "Apartment",
// status: "Available"
// });
// const dorms = await getDormListings()

export async function getDormListings(
  filters: PropertyFilters = {}
): Promise<Property[]> {
  
  let query = supabase
    .from("properties")   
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
    console.error("Supabase error:", error)
    throw new Error("Failed to fetch property listings")
  }

  return (data ?? []) as Property[]
}


/**
 * Search properties by name, description, or address
 */

// Domain / File: services/dorms/dormActions.ts
// Purpose: Search dorms by name, description, or address.
// Inputs: query: string – search keyword
// Returns: Array<DormSummary>
// Notes / Validation / Permissions: Authenticated users only; throws error if query fails
// Example usage:`
// const results = await searchDorms("Quezon City")

export async function searchDorms(query: string): Promise<Property[]> {

  if (!query.trim()) return []

  const searchTerm = `%${query.trim()}%`

  const { data, error } = await supabase
    .from("properties")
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
    console.error("Supabase search error:", error)
    throw new Error("Search failed")
  }

  return (data ?? []) as Property[]
}