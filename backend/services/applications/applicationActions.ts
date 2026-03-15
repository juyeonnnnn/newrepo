import { supabaseServer } from "../../lib/supabase/server"
import { ApplicationFilters } from "../../type/applications"

export interface ManagerApplication {
  application_id: string
  application_date: string
  application_status: string
  student_number: string
  property_id: string
  property_name?: string
  user_id?: string
  full_name?: string
  email?: string
}

export interface DormApplicationAnalytics {
  property_id: string
  property_name: string
  property_type: string
  status: string
  description: string
  price_range: number
  address: string
  longitude: number
  latitude: number
  application_count: number
}

/**
 * Retrieve applications with related property and student/user info.
 */
export async function getApplications(
  filters: ApplicationFilters = {}
) {
  const supabase = supabaseServer

  let query = supabase
    .from("applications")
    .select("*")

  if (filters.student_number) {
    query = query.eq("student_number", filters.student_number)
  }

  if (filters.property_id) {
    query = query.eq("property_id", filters.property_id)
  }

  if (filters.application_status) {
    query = query.eq("application_status", filters.application_status)
  }

  if (filters.application_date) {
    query = query.eq("application_date", filters.application_date)
  }

  const { data, error } = await query

//   console.log("applications raw data:", data)
//   console.log("applications raw error:", error)

  if (error) {
    throw error
  }

  return data ?? []
}

export async function getApplicationsByManager(userId: string) {
  const supabase = supabaseServer

  const { data, error } = await supabase
    .from("property_admins")
    .select("property_id")
    .eq("user_id", userId)

  if (error) throw error

  const propertyIds = (data ?? []).map((p) => p.property_id)

  if (propertyIds.length === 0) return []

  const results = await Promise.all(
    propertyIds.map((propertyId) =>
      getApplications({ property_id: propertyId })
    )
  )

  return results.flat()
}

export async function updateApplicationStatus(
  applicationId: string,
  applicationStatus: string
): Promise<void> {
  const supabase = supabaseServer

  const { error } = await supabase
    .from("applications")
    .update({ application_status: applicationStatus })
    .eq("application_id", applicationId)

  if (error) {
    console.error(error)
    throw new Error("Failed to update application status")
  }
}

export async function getApplicationsPerDormAnalytics(): Promise<DormApplicationAnalytics[]> {
  const supabase = supabaseServer

  const { data, error } = await supabase
    .from("applications")
    .select(`
      property_id,
      properties (
        property_id,
        property_name,
        property_type,
        status,
        description,
        price_range,
        address,
        longitude,
        latitude
      )
    `)

  if (error) {
    console.error(error)
    throw new Error("Failed to fetch applications per dorm analytics")
  }

  const counts = new Map<string, DormApplicationAnalytics>()

  for (const row of data ?? []) {
    const propertyDetails = Array.isArray(row.properties)
      ? row.properties[0]
      : row.properties

    if (!propertyDetails) {
      continue
    }

    const propertyId = propertyDetails.property_id

    if (!counts.has(propertyId)) {
      counts.set(propertyId, {
        property_id: propertyDetails.property_id,
        property_name: propertyDetails.property_name,
        property_type: propertyDetails.property_type,
        status: propertyDetails.status,
        description: propertyDetails.description,
        price_range: Number(propertyDetails.price_range),
        address: propertyDetails.address,
        longitude: Number(propertyDetails.longitude),
        latitude: Number(propertyDetails.latitude),
        application_count: 0,
      })
    }

    counts.get(propertyId)!.application_count += 1
  }

  return Array.from(counts.values()).sort(
    (a, b) => b.application_count - a.application_count
  )
}