// src/types/property.ts

/**
 * Represents a single dormitory or property in the system.
 * Matches the Supabase table schema for "dormitories".
 */
export interface Property {
  property_id: string           // UUID, primary key
  property_name: string         // Name of the property
  property_type: string         // Type of property (e.g., public, private)
  status: string                // Availability status (e.g., full, available)
  description: string           // Property description
  price_range: number           // Price (single value for simplicity)
  address: string               // Full property address
  longitude: number             // Map longitude
  latitude: number              // Map latitude
}

/**
 * Filters that can be applied when querying properties.
 * All fields are optional.
 */
export interface PropertyFilters {
  minPrice?: number             // Minimum price for filtering
  maxPrice?: number             // Maximum price for filtering
  propertyType?: string         // Filter by property type
  status?: string               // Filter by availability status
}