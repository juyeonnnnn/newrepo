// src/types/applications.ts

/**
 * Represents a single application in the system.
 * Matches the Supabase table schema for "applications".
 */
export interface Application {
  application_id: string        // UUID, primary key
  student_number: string        // Student number of applicant
  property_id: string           // UUID of the property being applied to
  application_date: string      // Date submitted (ISO string / YYYY-MM-DD)
  application_status: string    // Status (e.g., pending, approved, rejected)
}

/**
 * Represents the admin assignment/management of an application.
 * Matches the Supabase table schema for "application_management".
 */
export interface ApplicationManagement {
  application_id: string        // UUID, references applications.application_id
  user_id: string               // UUID, housing admin handling the application
}

/**
 * Filters that can be applied when querying applications.
 * All fields are optional.
 */
export interface ApplicationFilters {
  student_number?: string       // Filter by student number
  property_id?: string          // Filter by property
  application_status?: string   // Filter by application status
  application_date?: string     // Filter by exact application date
  user_id?: string              // Filter by assigned housing admin
}