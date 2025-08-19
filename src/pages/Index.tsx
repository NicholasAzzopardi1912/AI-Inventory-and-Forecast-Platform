import { useState } from "react";
import { Navigation } from "@/components/Dashboard/Navigation";
import { TabContent } from "@/components/Dashboard/TabContent";

const Index = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="min-h-screen bg-background">
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
      
      {/* Main Content */}
      <div className="lg:pl-64">
        <main className="p-6">
          <TabContent activeTab={activeTab} />
        </main>
      </div>
    </div>
  );
};

export default Index;
