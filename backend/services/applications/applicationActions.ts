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
 * Function: getApplications
 * Domain: services/applications
 * Purpose:
 *   Retrieve application records from the applications table based on the
 *   optional filters provided by the caller.
 * 
 * Inputs:
 *   - filters: ApplicationFilters - Optional filter object used to narrow down
 *     results by student number, property ID, application status, or application date.
 * 
 * Returns:
 *   Promise<any[]> - A promise that resolves to an array of matching application
 *   records. Returns an empty array if no records match.
 * 
 * Notes:
 *   - All filters are optional and only applied when present.
 *   - Uses exact-match filtering through Supabase query builders.
 *   - Throws the raw Supabase error if the fetch operation fails.
 *   - Frontend can safely assume the return value is always an array.
 * 
 * Example usage:
 *   const result = await getApplications({ property_id, application_status })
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

/**
 * Function: getApplicationsByManager
 * Domain: services/applications
 * Purpose:
 *   Retrieve all applications associated with the properties managed by a
 *   specific user by first resolving their property assignments from property_admins.
 * 
 * Inputs:
 *   - userId: string - The user ID of the manager whose assigned property
 *     applications should be fetched.
 * 
 * Returns:
 *   Promise<any[]> - A promise that resolves to a flattened array of applications
 *   belonging to all properties assigned to the manager. Returns an empty array
 *   if the manager has no assigned properties.
 * 
 * Notes:
 *   - Requires a valid user ID that exists in the property_admins table.
 *   - Fetches property IDs first, then reuses getApplications for each property.
 *   - Throws the raw Supabase error if property assignment lookup fails.
 *   - Frontend should expect an empty array when the manager has no managed properties.
 *   - Useful for role-based dashboards where managers only view applications
 *     tied to their assigned dorms or properties.
 * 
 * Example usage:
 *   const result = await getApplicationsByManager(userId)
 */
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

/**
 * Function: updateApplicationStatus
 * Domain: services/applications
 * Purpose:
 *   Update the application_status field of a specific application record.
 * 
 * Inputs:
 *   - applicationId: string - The unique ID of the application to update.
 *   - applicationStatus: string - The new status value to assign to the application.
 * 
 * Returns:
 *   Promise<void> - Resolves when the application status update succeeds.
 * 
 * Notes:
 *   - Requires a valid application ID that exists in the applications table.
 *   - No internal validation is performed on the applicationStatus value, so
 *     frontend should only send allowed status values.
 *   - Logs the original Supabase error to the console before throwing a generic error.
 *   - Throws a generic Error with the message "Failed to update application status"
 *     when the update operation fails.
 *   - Useful for manager/admin review workflows where application status changes
 *     are triggered from UI actions.
 * 
 * Example usage:
 *   const result = await updateApplicationStatus(applicationId, applicationStatus)
 */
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

/**
 * Function: getApplicationsPerDormAnalytics
 * Domain: services/applications
 * Purpose:
 *   Generate per-dorm analytics by counting how many applications are associated
 *   with each property and returning the related property details together with
 *   the computed application count.
 * 
 * Inputs:
 *   - None
 * 
 * Returns:
 *   Promise<DormApplicationAnalytics[]> - A promise that resolves to an array
 *   of dorm/property analytics objects sorted by descending application count.
 * 
 * Notes:
 *   - Fetches applications together with related property data from the properties table.
 *   - Skips rows where related property details are missing.
 *   - Converts numeric-like property fields such as price_range, longitude, and latitude
 *     into numbers before returning them.
 *   - Throws a generic Error with the message
 *     "Failed to fetch applications per dorm analytics" if the query fails.
 *   - Frontend can use this for charts, ranking cards, heatmaps, or dorm demand summaries.
 *   - No additional permissions are enforced in this function; access control should be
 *     handled by the calling layer or database policies if needed.
 * 
 * Example usage:
 *   const result = await getApplicationsPerDormAnalytics()
 */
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