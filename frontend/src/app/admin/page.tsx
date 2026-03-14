'use client';

import { useProperty } from "@/context/PropertyContext";
import PortfolioDashboard from "@/components/admin/dashboards/PortfolioDashboard";
import ManagerDashboard from "@/components/admin/dashboards/ManagerDashboard";

export default function AdminRootPage() {
  const { role, activeProperty } = useProperty();

  // If we are in "Manager" role, we should show the building dashboard.
  // If we are in "Landlord" role but have an active property, we also show building dashboard.
  // Otherwise, we show the Global Portfolio dashboard.
  
  if (role === 'manager' || activeProperty) {
    return <ManagerDashboard propertyName={activeProperty?.name} />;
  }

  return <PortfolioDashboard />;
}
