import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { KPICard } from "./KPICard";
import { 
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line
} from "recharts";
import { 
  Users, 
  UserCheck, 
  Heart, 
  ShoppingCart,
  TrendingUp,
  Calendar
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const customerSegments = [
  { name: 'New Customers', value: 35, color: 'hsl(var(--chart-primary))', count: 347 },
  { name: 'Regular Customers', value: 45, color: 'hsl(var(--chart-secondary))', count: 446 },
  { name: 'VIP Customers', value: 15, color: 'hsl(var(--chart-tertiary))', count: 149 },
  { name: 'Inactive', value: 5, color: 'hsl(var(--muted))', count: 50 }
];

const loyaltyTrends = [
  { month: 'Aug', newCustomers: 89, returningCustomers: 156, retention: 68 },
  { month: 'Sep', newCustomers: 94, returningCustomers: 178, retention: 72 },
  { month: 'Oct', newCustomers: 78, returningCustomers: 189, retention: 75 },
  { month: 'Nov', newCustomers: 102, returningCustomers: 201, retention: 78 },
  { month: 'Dec', newCustomers: 118, returningCustomers: 234, retention: 81 },
  { month: 'Jan', newCustomers: 95, returningCustomers: 267, retention: 84 }
];

const frequentCombinations = [
  { items: 'Margherita Pizza + Caesar Salad', frequency: 145, revenue: 2175, confidence: '78%' },
  { items: 'Grilled Salmon + House Wine', frequency: 98, revenue: 2352, confidence: '72%' },
  { items: 'Pasta Carbonara + Garlic Bread', frequency: 87, revenue: 1305, confidence: '65%' },
  { items: 'Ribeye Steak + Loaded Fries', frequency: 76, revenue: 2584, confidence: '68%' },
  { items: 'Chicken Wings + Draft Beer', frequency: 134, revenue: 1608, confidence: '81%' }
];

const customerBehavior = [
  { timeSlot: '11:00-12:00', orders: 23, avgSpend: 42.50, customerType: 'Business lunch' },
  { timeSlot: '12:00-13:00', orders: 45, avgSpend: 38.75, customerType: 'Quick lunch' },
  { timeSlot: '13:00-14:00', orders: 38, avgSpend: 41.20, customerType: 'Leisure lunch' },
  { timeSlot: '18:00-19:00', orders: 52, avgSpend: 68.90, customerType: 'Early dinner' },
  { timeSlot: '19:00-20:00', orders: 67, avgSpend: 72.30, customerType: 'Prime dinner' },
  { timeSlot: '20:00-21:00', orders: 41, avgSpend: 76.50, customerType: 'Late dinner' }
];

const topCustomers = [
  { name: 'Michael Johnson', visits: 24, totalSpent: 1847, lastVisit: '2024-01-21', tier: 'VIP' },
  { name: 'Sarah Williams', visits: 19, totalSpent: 1456, lastVisit: '2024-01-20', tier: 'VIP' },
  { name: 'David Chen', visits: 16, totalSpent: 1234, lastVisit: '2024-01-19', tier: 'Regular' },
  { name: 'Emma Davis', visits: 21, totalSpent: 1678, lastVisit: '2024-01-21', tier: 'VIP' },
  { name: 'James Wilson', visits: 14, totalSpent: 987, lastVisit: '2024-01-18', tier: 'Regular' }
];

const seasonalTrends = [
  { period: 'Spring', pizza: 120, salads: 180, seafood: 95, steaks: 85 },
  { period: 'Summer', pizza: 95, salads: 220, seafood: 150, steaks: 70 },
  { period: 'Fall', pizza: 140, salads: 130, seafood: 110, steaks: 120 },
  { period: 'Winter', pizza: 160, salads: 90, seafood: 80, steaks: 140 }
];

export const CustomerInsightsTab = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Customer Insights</h1>
          <p className="text-muted-foreground">Understand your customers' behavior and preferences</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Calendar className="h-4 w-4 mr-2" />
            Last 30 Days
          </Button>
          <Button size="sm">
            Export Report
          </Button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Total Customers"
          value="992"
          change="+12.3%"
          changeType="positive"
          icon={Users}
          description="vs last month"
        />
        <KPICard
          title="Returning Customers"
          value="267"
          change="+18.5%"
          changeType="positive"
          icon={UserCheck}
          description="this month"
        />
        <KPICard
          title="Customer Retention"
          value="84%"
          change="+6.2%"
          changeType="positive"
          icon={Heart}
          description="vs last month"
        />
        <KPICard
          title="Avg Customer Value"
          value="$156.80"
          change="+8.9%"
          changeType="positive"
          icon={ShoppingCart}
          description="lifetime value"
        />
      </div>

      {/* Customer Segments and Loyalty Trends */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Customer Segments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={customerSegments}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={120}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {customerSegments.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '6px'
                    }}
                    formatter={(value, name) => [`${value}%`, name]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {customerSegments.map((segment, index) => (
                <div key={index} className="flex items-center text-sm">
                  <div 
                    className="w-3 h-3 rounded-full mr-2" 
                    style={{ backgroundColor: segment.color }}
                  />
                  <div className="flex-1">
                    <span className="text-muted-foreground">{segment.name}</span>
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{segment.value}%</span>
                      <span className="text-xs text-muted-foreground">({segment.count})</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Customer Retention Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={loyaltyTrends}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--muted))" />
                  <XAxis 
                    dataKey="month" 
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
                  <Line 
                    type="monotone" 
                    dataKey="retention" 
                    stroke="hsl(var(--chart-primary))" 
                    strokeWidth={2}
                    dot={{ fill: 'hsl(var(--chart-primary))' }}
                    name="Retention Rate (%)"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="returningCustomers" 
                    stroke="hsl(var(--chart-secondary))" 
                    strokeWidth={2}
                    dot={{ fill: 'hsl(var(--chart-secondary))' }}
                    name="Returning Customers"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Basket Analysis and Customer Behavior */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Frequent Item Combinations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {frequentCombinations.map((combo, index) => (
                <div key={index} className="p-3 bg-muted/30 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-sm">{combo.items}</span>
                    <Badge variant="secondary">{combo.confidence}</Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>{combo.frequency} orders</span>
                    <span className="font-medium text-foreground">${combo.revenue.toLocaleString()}</span>
                  </div>
                  <Progress value={parseInt(combo.confidence)} className="h-1 mt-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Customer Behavior by Time</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={customerBehavior}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--muted))" />
                  <XAxis 
                    dataKey="timeSlot" 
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
                    formatter={(value, name) => [
                      name === 'avgSpend' ? `$${value}` : value,
                      name === 'avgSpend' ? 'Avg Spend' : 'Orders'
                    ]}
                  />
                  <Bar 
                    dataKey="orders" 
                    fill="hsl(var(--chart-primary))"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Top Customers and Seasonal Trends */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Top Customers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topCustomers.map((customer, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-sm font-medium">
                      {customer.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="font-medium">{customer.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {customer.visits} visits • Last: {new Date(customer.lastVisit).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">${customer.totalSpent.toLocaleString()}</p>
                    <Badge 
                      variant={customer.tier === 'VIP' ? 'default' : 'secondary'}
                      className="text-xs"
                    >
                      {customer.tier}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Seasonal Preferences</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={seasonalTrends}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--muted))" />
                  <XAxis 
                    dataKey="period" 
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
                  <Bar dataKey="pizza" stackId="a" fill="hsl(var(--chart-primary))" />
                  <Bar dataKey="salads" stackId="a" fill="hsl(var(--chart-secondary))" />
                  <Bar dataKey="seafood" stackId="a" fill="hsl(var(--chart-tertiary))" />
                  <Bar dataKey="steaks" stackId="a" fill="hsl(var(--chart-quaternary))" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {[
                { name: 'Pizza', color: 'hsl(var(--chart-primary))' },
                { name: 'Salads', color: 'hsl(var(--chart-secondary))' },
                { name: 'Seafood', color: 'hsl(var(--chart-tertiary))' },
                { name: 'Steaks', color: 'hsl(var(--chart-quaternary))' }
              ].map((item, index) => (
                <div key={index} className="flex items-center text-sm">
                  <div 
                    className="w-3 h-3 rounded-full mr-2" 
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-muted-foreground">{item.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};