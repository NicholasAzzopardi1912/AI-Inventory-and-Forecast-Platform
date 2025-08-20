import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { KPICard } from "./KPICard";
import { 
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
  Package, 
  AlertTriangle, 
  TrendingDown, 
  RefreshCw,
  Search,
  Filter,
  Plus
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";

const stockLevels = [
  { item: 'Mozzarella Cheese', current: 8, minimum: 15, maximum: 50, unit: 'lbs', status: 'critical', lastOrder: '2024-01-18', supplier: 'Dairy Direct' },
  { item: 'Tomato Sauce', current: 22, minimum: 20, maximum: 60, unit: 'cans', status: 'low', lastOrder: '2024-01-20', supplier: 'Farm Fresh' },
  { item: 'Salmon Fillets', current: 35, minimum: 25, maximum: 80, unit: 'pieces', status: 'good', lastOrder: '2024-01-21', supplier: 'Ocean Catch' },
  { item: 'Flour', current: 45, minimum: 30, maximum: 100, unit: 'lbs', status: 'good', lastOrder: '2024-01-19', supplier: 'Mill Co' },
  { item: 'Olive Oil', current: 18, minimum: 15, maximum: 40, unit: 'bottles', status: 'low', lastOrder: '2024-01-17', supplier: 'Mediterranean Oils' },
  { item: 'Lettuce', current: 12, minimum: 20, maximum: 50, unit: 'heads', status: 'critical', lastOrder: '2024-01-21', supplier: 'Green Valley' }
];

const wasteData = [
  { date: '2024-01-15', waste: 45, cost: 127 },
  { date: '2024-01-16', waste: 32, cost: 89 },
  { date: '2024-01-17', waste: 28, cost: 76 },
  { date: '2024-01-18', waste: 52, cost: 145 },
  { date: '2024-01-19', waste: 38, cost: 102 },
  { date: '2024-01-20', waste: 25, cost: 68 },
  { date: '2024-01-21', waste: 31, cost: 84 }
];

const reorderSuggestions = [
  { item: 'Mozzarella Cheese', suggestedQuantity: 30, cost: 180, urgency: 'High', deliveryDate: '2024-01-23', reason: 'Below minimum stock' },
  { item: 'Lettuce', suggestedQuantity: 25, cost: 87, urgency: 'High', deliveryDate: '2024-01-23', reason: 'Below minimum stock' },
  { item: 'Tomato Sauce', suggestedQuantity: 40, cost: 120, urgency: 'Medium', deliveryDate: '2024-01-24', reason: 'Approaching minimum' },
  { item: 'Olive Oil', suggestedQuantity: 20, cost: 240, urgency: 'Medium', deliveryDate: '2024-01-24', reason: 'Approaching minimum' }
];

const usageAnalytics = [
  { item: 'Mozzarella', daily: 4.2, weekly: 29.4, trend: 'increasing' },
  { item: 'Tomato Sauce', daily: 3.8, weekly: 26.6, trend: 'stable' },
  { item: 'Salmon', daily: 5.1, weekly: 35.7, trend: 'increasing' },
  { item: 'Lettuce', daily: 6.3, weekly: 44.1, trend: 'decreasing' }
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'critical': return 'text-error bg-error/10 border-error';
    case 'low': return 'text-warning bg-warning/10 border-warning';
    case 'good': return 'text-success bg-success/10 border-success';
    default: return 'text-muted-foreground bg-muted border-border';
  }
};

const getUrgencyColor = (urgency: string) => {
  switch (urgency) {
    case 'High': return 'text-error bg-error/10';
    case 'Medium': return 'text-warning bg-warning/10';
    case 'Low': return 'text-success bg-success/10';
    default: return 'text-muted-foreground bg-muted';
  }
};

export const InventoryTab = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Inventory Management</h1>
          <p className="text-muted-foreground">Real-time stock tracking and intelligent reorder suggestions</p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search items..." className="pl-10 w-64" />
          </div>
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
          <Button size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Add Item
          </Button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Items in Stock"
          value="342"
          change="+5.2%"
          changeType="positive"
          icon={Package}
          description="vs last month"
        />
        <KPICard
          title="Low Stock Alerts"
          value="6"
          change="+2"
          changeType="negative"
          icon={AlertTriangle}
          description="require attention"
        />
        <KPICard
          title="Weekly Waste"
          value="$691"
          change="-15.3%"
          changeType="positive"
          icon={TrendingDown}
          description="vs last week"
        />
        <KPICard
          title="Pending Reorders"
          value="4"
          change="+1"
          changeType="neutral"
          icon={RefreshCw}
          description="items to reorder"
        />
      </div>

      {/* Stock Levels and Waste Chart */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Current Stock Levels</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {stockLevels.map((item, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="font-medium">{item.item}</span>
                      <Badge variant="outline" className={getStatusColor(item.status)}>
                        {item.status}
                      </Badge>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {item.current} {item.unit}
                    </span>
                  </div>
                  <Progress 
                    value={(item.current / item.maximum) * 100} 
                    className="h-2"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Min: {item.minimum} {item.unit}</span>
                    <span>Max: {item.maximum} {item.unit}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Daily Waste Tracking</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={wasteData}>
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
                    formatter={(value, name) => [
                      name === 'cost' ? `$${value}` : `${value} lbs`,
                      name === 'cost' ? 'Cost' : 'Weight'
                    ]}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="cost" 
                    stroke="hsl(var(--chart-warning))" 
                    strokeWidth={2}
                    dot={{ fill: 'hsl(var(--chart-warning))' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Reorder Suggestions and Usage Analytics */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <RefreshCw className="h-5 w-5 mr-2" />
              AI Reorder Suggestions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {reorderSuggestions.map((suggestion, index) => (
                <div key={index} className="p-4 bg-muted/30 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <span className="font-medium">{suggestion.item}</span>
                      <Badge className={getUrgencyColor(suggestion.urgency)}>
                        {suggestion.urgency}
                      </Badge>
                    </div>
                    <span className="font-medium">${suggestion.cost}</span>
                  </div>
                  <div className="text-sm text-muted-foreground space-y-1">
                    <p>Suggested quantity: {suggestion.suggestedQuantity} units</p>
                    <p>Delivery: {new Date(suggestion.deliveryDate).toLocaleDateString()}</p>
                    <p>Reason: {suggestion.reason}</p>
                  </div>
                  <div className="flex space-x-2 mt-3">
                    <Button
                      size="sm"
                      variant="default"
                      className="bg-black text-white hover:bg-blue-600 hover:text-white"
                    >
                      Order Now
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-blue-200 text-blue-200 hover:bg-blue-600 hover:text-white"
                    >
                      Schedule
                    </Button>
                    </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Usage Analytics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {usageAnalytics.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                  <div>
                    <p className="font-medium">{item.item}</p>
                    <p className="text-sm text-muted-foreground">
                      {item.daily} units/day • {item.weekly} units/week
                    </p>
                  </div>
                  <div className="text-right">
                    <Badge 
                      variant="outline" 
                      className={
                        item.trend === 'increasing' ? 'text-chart-primary border-chart-primary' :
                        item.trend === 'decreasing' ? 'text-chart-warning border-chart-warning' :
                        'text-muted-foreground border-border'
                      }
                    >
                      {item.trend}
                    </Badge>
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