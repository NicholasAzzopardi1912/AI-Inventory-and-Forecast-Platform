import { KPICard } from "./KPICard";
import { SalesChart, TopItemsChart, CategoryChart } from "./ChartContainer";
import { 
  DollarSign, 
  ShoppingBag, 
  TrendingUp, 
  Users,
  AlertTriangle,
  Clock
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const DashboardHome = () => {
  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Today's Revenue"
          value="$4,847"
          change="+12.5%"
          changeType="positive"
          icon={DollarSign}
          description="vs yesterday"
        />
        <KPICard
          title="Total Orders"
          value="89"
          change="+8.2%"
          changeType="positive"
          icon={ShoppingBag}
          description="vs yesterday"
        />
        <KPICard
          title="Avg Order Value"
          value="$54.46"
          change="+3.8%"
          changeType="positive"
          icon={TrendingUp}
          description="vs yesterday"
        />
        <KPICard
          title="Active Customers"
          value="1,247"
          change="+15.3%"
          changeType="positive"
          icon={Users}
          description="this month"
        />
      </div>

      {/* Alerts */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <AlertTriangle className="h-5 w-5 mr-2 text-warning" />
            Today's Alerts
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-warning/10 rounded-lg">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-warning rounded-full mr-3" />
                <div>
                  <p className="font-medium text-sm">Low Stock Alert</p>
                  <p className="text-xs text-muted-foreground">Mozzarella cheese is running low (8 units left)</p>
                </div>
              </div>
              <Badge variant="outline" className="text-warning border-warning">
                Inventory
              </Badge>
            </div>
            <div className="flex items-center justify-between p-3 bg-chart-primary/10 rounded-lg">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-chart-primary rounded-full mr-3" />
                <div>
                  <p className="font-medium text-sm">Peak Hour Approaching</p>
                  <p className="text-xs text-muted-foreground">Expected 40% increase in orders at 7 PM</p>
                </div>
              </div>
              <Badge variant="outline" className="text-chart-primary border-chart-primary">
                Prediction
              </Badge>
            </div>
            <div className="flex items-center justify-between p-3 bg-success/10 rounded-lg">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-success rounded-full mr-3" />
                <div>
                  <p className="font-medium text-sm">Sales Target Achievement</p>
                  <p className="text-xs text-muted-foreground">Daily target reached 2 hours early!</p>
                </div>
              </div>
              <Badge variant="outline" className="text-success border-success">
                Sales
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Charts */}
      <div className="grid gap-6 md:grid-cols-2">
        <SalesChart />
        <TopItemsChart />
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <CategoryChart />
        
        {/* Busiest Hours */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Clock className="h-5 w-5 mr-2" />
              Busiest Hours Today
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { time: '7:00 PM', orders: 23, percentage: 100 },
                { time: '6:30 PM', orders: 18, percentage: 78 },
                { time: '8:00 PM', orders: 16, percentage: 70 },
                { time: '1:00 PM', orders: 14, percentage: 61 },
                { time: '7:30 PM', orders: 12, percentage: 52 }
              ].map((hour, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center">
                    <span className="text-sm font-medium w-16">{hour.time}</span>
                    <div className="w-24 bg-muted rounded-full h-2 mx-3">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all"
                        style={{ width: `${hour.percentage}%` }}
                      />
                    </div>
                  </div>
                  <span className="text-sm text-muted-foreground">{hour.orders} orders</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Stats</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Week's Best Day</span>
                <span className="font-medium">Saturday</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Most Popular Item</span>
                <span className="font-medium">Margherita Pizza</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Customer Satisfaction</span>
                <div className="flex items-center">
                  <span className="font-medium mr-1">4.8</span>
                  <span className="text-warning">★★★★★</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Staff on Duty</span>
                <span className="font-medium">8 members</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Table Turnover</span>
                <span className="font-medium">3.2x/day</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};