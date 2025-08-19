import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { KPICard } from "./KPICard";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  AreaChart,
  Area
} from "recharts";
import { 
  DollarSign, 
  TrendingUp, 
  ShoppingBag, 
  Clock,
  Calendar,
  Filter
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const dailySalesData = [
  { date: '2024-01-15', revenue: 4200, orders: 78, avgOrder: 53.85 },
  { date: '2024-01-16', revenue: 3800, orders: 69, avgOrder: 55.07 },
  { date: '2024-01-17', revenue: 4500, orders: 85, avgOrder: 52.94 },
  { date: '2024-01-18', revenue: 5200, orders: 96, avgOrder: 54.17 },
  { date: '2024-01-19', revenue: 4800, orders: 89, avgOrder: 53.93 },
  { date: '2024-01-20', revenue: 5600, orders: 104, avgOrder: 53.85 },
  { date: '2024-01-21', revenue: 5100, orders: 95, avgOrder: 53.68 }
];

const hourlyData = [
  { hour: '10:00', orders: 5, revenue: 287 },
  { hour: '11:00', orders: 12, revenue: 648 },
  { hour: '12:00', orders: 28, revenue: 1456 },
  { hour: '13:00', orders: 31, revenue: 1612 },
  { hour: '14:00', orders: 18, revenue: 934 },
  { hour: '15:00', orders: 8, revenue: 432 },
  { hour: '16:00', orders: 6, revenue: 324 },
  { hour: '17:00', orders: 15, revenue: 795 },
  { hour: '18:00', orders: 35, revenue: 1890 },
  { hour: '19:00', orders: 42, revenue: 2268 },
  { hour: '20:00', orders: 38, revenue: 2052 },
  { hour: '21:00', orders: 25, revenue: 1350 }
];

const topPerformingItems = [
  { item: 'Truffle Pasta', sales: 142, revenue: 4544, margin: '68%', trend: '+15%' },
  { item: 'Grilled Salmon', sales: 118, revenue: 3776, margin: '72%', trend: '+8%' },
  { item: 'Caesar Salad', sales: 95, revenue: 1425, margin: '78%', trend: '+22%' },
  { item: 'Ribeye Steak', sales: 78, revenue: 3354, margin: '65%', trend: '+5%' },
  { item: 'Margherita Pizza', sales: 156, revenue: 2496, margin: '58%', trend: '+12%' }
];

const salesByCategory = [
  { category: 'Mains', thisWeek: 15420, lastWeek: 14280, change: 8.0 },
  { category: 'Appetizers', thisWeek: 6840, lastWeek: 6120, change: 11.8 },
  { category: 'Desserts', thisWeek: 3280, lastWeek: 3150, change: 4.1 },
  { category: 'Beverages', thisWeek: 4960, lastWeek: 4680, change: 6.0 },
  { category: 'Specials', thisWeek: 2890, lastWeek: 2340, change: 23.5 }
];

export const SalesTab = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Sales Analytics</h1>
          <p className="text-muted-foreground">Comprehensive sales trends and revenue insights</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Calendar className="h-4 w-4 mr-2" />
            Last 7 Days
          </Button>
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Weekly Revenue"
          value="$33,390"
          change="+12.5%"
          changeType="positive"
          icon={DollarSign}
          description="vs last week"
        />
        <KPICard
          title="Total Orders"
          value="616"
          change="+8.7%"
          changeType="positive"
          icon={ShoppingBag}
          description="vs last week"
        />
        <KPICard
          title="Avg Order Value"
          value="$54.20"
          change="+3.2%"
          changeType="positive"
          icon={TrendingUp}
          description="vs last week"
        />
        <KPICard
          title="Peak Hour Revenue"
          value="$2,268"
          change="+18.5%"
          changeType="positive"
          icon={Clock}
          description="7 PM yesterday"
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Daily Revenue Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={dailySalesData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--muted))" />
                  <XAxis 
                    dataKey="date" 
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                    tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '6px'
                    }}
                    formatter={(value) => [`$${value}`, 'Revenue']}
                    labelFormatter={(value) => new Date(value).toLocaleDateString()}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="revenue"
                    stroke="hsl(var(--chart-primary))" 
                    fill="hsl(var(--chart-primary) / 0.2)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Hourly Orders Heatmap</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={hourlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--muted))" />
                  <XAxis 
                    dataKey="hour" 
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                  />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '6px'
                    }}
                  />
                  <Bar 
                    dataKey="orders" 
                    fill="hsl(var(--chart-secondary))"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance Tables */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Top Performing Items</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topPerformingItems.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-sm font-medium">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-medium">{item.item}</p>
                      <p className="text-sm text-muted-foreground">{item.sales} orders</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">${item.revenue.toLocaleString()}</p>
                    <div className="flex items-center space-x-2">
                      <Badge variant="secondary" className="text-xs">{item.margin}</Badge>
                      <span className="text-xs text-success">{item.trend}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Sales by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {salesByCategory.map((category, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{category.category}</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium">${category.thisWeek.toLocaleString()}</span>
                      <span className={`text-xs ${category.change > 0 ? 'text-success' : 'text-error'}`}>
                        {category.change > 0 ? '+' : ''}{category.change}%
                      </span>
                    </div>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full transition-all"
                      style={{ width: `${(category.thisWeek / 15420) * 100}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Last week: ${category.lastWeek.toLocaleString()}</span>
                    <span>{Math.round((category.thisWeek / 33390) * 100)}% of total</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};