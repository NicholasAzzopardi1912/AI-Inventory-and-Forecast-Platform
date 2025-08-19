import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
  PieChart,
  Pie,
  Cell
} from "recharts";

// Mock data for demonstrations
const salesData = [
  { name: 'Mon', revenue: 2400, orders: 45 },
  { name: 'Tue', revenue: 3200, orders: 62 },
  { name: 'Wed', revenue: 2800, orders: 54 },
  { name: 'Thu', revenue: 3800, orders: 71 },
  { name: 'Fri', revenue: 4500, orders: 89 },
  { name: 'Sat', revenue: 5200, orders: 98 },
  { name: 'Sun', revenue: 4800, orders: 92 }
];

const topItemsData = [
  { name: 'Margherita Pizza', sales: 125, revenue: 1875 },
  { name: 'Caesar Salad', sales: 89, revenue: 1068 },
  { name: 'Grilled Salmon', sales: 67, revenue: 1608 },
  { name: 'Pasta Carbonara', sales: 78, revenue: 1170 },
  { name: 'Chicken Wings', sales: 56, revenue: 672 }
];

const categoryData = [
  { name: 'Pizza', value: 35, color: 'hsl(var(--chart-primary))' },
  { name: 'Salads', value: 25, color: 'hsl(var(--chart-secondary))' },
  { name: 'Mains', value: 20, color: 'hsl(var(--chart-tertiary))' },
  { name: 'Appetizers', value: 12, color: 'hsl(var(--chart-quaternary))' },
  { name: 'Desserts', value: 8, color: 'hsl(var(--chart-warning))' }
];

export const SalesChart = () => (
  <Card>
    <CardHeader>
      <CardTitle>Weekly Sales Trend</CardTitle>
    </CardHeader>
    <CardContent>
      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={salesData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--muted))" />
            <XAxis 
              dataKey="name" 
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
              dataKey="revenue" 
              stroke="hsl(var(--chart-primary))" 
              strokeWidth={2}
              dot={{ fill: 'hsl(var(--chart-primary))' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </CardContent>
  </Card>
);

export const TopItemsChart = () => (
  <Card>
    <CardHeader>
      <CardTitle>Top Selling Items</CardTitle>
    </CardHeader>
    <CardContent>
      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={topItemsData} layout="horizontal">
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--muted))" />
            <XAxis type="number" stroke="hsl(var(--muted-foreground))" fontSize={12} />
            <YAxis 
              type="category" 
              dataKey="name" 
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              width={120}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '6px'
              }}
            />
            <Bar 
              dataKey="sales" 
              fill="hsl(var(--chart-secondary))"
              radius={[0, 4, 4, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </CardContent>
  </Card>
);

export const CategoryChart = () => (
  <Card>
    <CardHeader>
      <CardTitle>Sales by Category</CardTitle>
    </CardHeader>
    <CardContent>
      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={categoryData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={120}
              paddingAngle={5}
              dataKey="value"
            >
              {categoryData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '6px'
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2">
        {categoryData.map((item, index) => (
          <div key={index} className="flex items-center text-sm">
            <div 
              className="w-3 h-3 rounded-full mr-2" 
              style={{ backgroundColor: item.color }}
            />
            <span className="text-muted-foreground">{item.name}</span>
            <span className="ml-auto font-medium">{item.value}%</span>
          </div>
        ))}
      </div>
    </CardContent>
  </Card>
);