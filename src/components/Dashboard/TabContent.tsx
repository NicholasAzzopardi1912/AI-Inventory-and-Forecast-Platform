import { DashboardHome } from "./DashboardHome";
import { SalesTab } from "./SalesTab";
import { InventoryTab } from "./InventoryTab";
import { CustomerInsightsTab } from "./CustomerInsightsTab";
import { AIPredictionsTab } from "./AIPredictionsTab";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Construction } from "lucide-react";

interface TabContentProps {
  activeTab: string;
}

export const TabContent = ({ activeTab }: TabContentProps) => {
  switch (activeTab) {
    case 'dashboard':
      return <DashboardHome />;
    
    case 'sales':
      return <SalesTab />;
    
    case 'inventory':
      return <InventoryTab />;
    
    case 'customers':
      return <CustomerInsightsTab />;
    
    case 'predictions':
      return <AIPredictionsTab />;
    
    default:
      return <DashboardHome />;
  }
};