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
  Brain, 
  TrendingUp, 
  Target, 
  Zap,
  AlertCircle,
  DollarSign,
  Calendar
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const demandForecast = [
  { date: '2024-01-22', predicted: 4200, confidence: 92, actual: null },
  { date: '2024-01-23', predicted: 4600, confidence: 89, actual: null },
  { date: '2024-01-24', predicted: 3800, confidence: 87, actual: null },
  { date: '2024-01-25', predicted: 5100, confidence: 91, actual: null },
  { date: '2024-01-26', predicted: 5800, confidence: 88, actual: null },
  { date: '2024-01-27', predicted: 6200, confidence: 93, actual: null },
  { date: '2024-01-28', predicted: 5900, confidence: 90, actual: null }
];

const inventoryOptimization = [
  { item: 'Salmon Fillets', currentStock: 35, optimalStock: 45, reorderPoint: 25, savings: 234, status: 'optimize' },
  { item: 'Mozzarella Cheese', currentStock: 8, optimalStock: 25, reorderPoint: 15, savings: 156, status: 'critical' },
  { item: 'Lettuce', currentStock: 12, optimalStock: 30, reorderPoint: 20, savings: 89, status: 'reorder' },
  { item: 'Olive Oil', currentStock: 18, optimalStock: 22, reorderPoint: 15, savings: 67, status: 'maintain' },
  { item: 'Flour', currentStock: 45, optimalStock: 40, reorderPoint: 30, savings: 123, status: 'reduce' }
];

const profitabilityScenarios = [
  { 
    scenario: 'Menu Price Increase (+5%)',
    revenueImpact: '+$1,890',
    demandImpact: '-3.2%',
    profitImpact: '+$1,456',
    confidence: 87,
    recommendation: 'Recommended'
  },
  { 
    scenario: 'Happy Hour Extension',
    revenueImpact: '+$2,340',
    demandImpact: '+8.5%',
    profitImpact: '+$1,789',
    confidence: 91,
    recommendation: 'Highly Recommended'
  },
  { 
    scenario: 'Premium Menu Addition',
    revenueImpact: '+$3,120',
    demandImpact: '+12.3%',
    profitImpact: '+$2,234',
    confidence: 73,
    recommendation: 'Test Market'
  },
  { 
    scenario: 'Lunch Combo Deals',
    revenueImpact: '+$1,456',
    demandImpact: '+15.7%',
    profitImpact: '+$967',
    confidence: 85,
    recommendation: 'Recommended'
  }
];

const aiInsights = [
  {
    type: 'Demand Prediction',
    insight: 'Friday evening rush will be 23% higher than usual due to local event',
    impact: 'High',
    action: 'Increase staff by 2 servers',
    confidence: 94
  },
  {
    type: 'Inventory Alert',
    insight: 'Tomato sauce consumption increased 18% - adjust automatic reordering',
    impact: 'Medium',
    action: 'Update reorder quantities',
    confidence: 89
  },
  {
    type: 'Menu Optimization',
    insight: 'Seafood dishes showing 34% higher margin potential in winter',
    impact: 'High',
    action: 'Promote seafood specials',
    confidence: 91
  },
  {
    type: 'Customer Behavior',
    insight: 'Dessert orders increase 45% when suggested after appetizers',
    impact: 'Medium',
    action: 'Train staff on upselling timing',
    confidence: 87
  }
];

const weeklyPredictions = [
  { day: 'Mon', orders: 67, revenue: 3420, confidence: 89 },
  { day: 'Tue', orders: 72, revenue: 3680, confidence: 91 },
  { day: 'Wed', orders: 58, revenue: 2890, confidence: 85 },
  { day: 'Thu', orders: 84, revenue: 4340, confidence: 88 },
  { day: 'Fri', orders: 126, revenue: 6890, confidence: 94 },
  { day: 'Sat', orders: 145, revenue: 7820, confidence: 96 },
  { day: 'Sun', orders: 118, revenue: 6240, confidence: 92 }
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'critical': return 'text-error bg-error/10';
    case 'reorder': return 'text-warning bg-warning/10';
    case 'optimize': return 'text-chart-primary bg-chart-primary/10';
    case 'reduce': return 'text-chart-warning bg-chart-warning/10';
    case 'maintain': return 'text-success bg-success/10';
    default: return 'text-muted-foreground bg-muted';
  }
};

const getImpactColor = (impact: string) => {
  switch (impact) {
    case 'High': return 'text-error';
    case 'Medium': return 'text-warning';
    case 'Low': return 'text-success';
    default: return 'text-muted-foreground';
  }
};

export const AIPredictionsTab = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">AI Predictions</h1>
          <p className="text-muted-foreground">Smart forecasts and optimization recommendations</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Calendar className="h-4 w-4 mr-2" />
            Forecast Range
          </Button>
          <Button size="sm">
            <Brain className="h-4 w-4 mr-2" />
            Retrain Models
          </Button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title="Forecast Accuracy"
          value="91.3%"
          change="+2.1%"
          changeType="positive"
          icon={Target}
          description="7-day average"
        />
        <KPICard
          title="Predicted Revenue"
          value="$35,820"
          change="+8.4%"
          changeType="positive"
          icon={DollarSign}
          description="next 7 days"
        />
        <KPICard
          title="Optimization Savings"
          value="$2,340"
          change="+15.2%"
          changeType="positive"
          icon={TrendingUp}
          description="this month"
        />
        <KPICard
          title="AI Insights"
          value="12"
          change="+3"
          changeType="positive"
          icon={Zap}
          description="actionable items"
        />
      </div>

      {/* Demand Forecast and Weekly Predictions */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Brain className="h-5 w-5 mr-2" />
              7-Day Demand Forecast
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={demandForecast}>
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
                      name === 'predicted' ? `$${value}` : `${value}%`,
                      name === 'predicted' ? 'Predicted Revenue' : 'Confidence'
                    ]}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="predicted"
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
            <CardTitle>Weekly Order Predictions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyPredictions}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--muted))" />
                  <XAxis 
                    dataKey="day" 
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

      {/* Inventory Optimization */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Target className="h-5 w-5 mr-2" />
            AI Inventory Optimization
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {inventoryOptimization.map((item, index) => (
              <div key={index} className="p-4 bg-muted/30 rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <span className="font-medium">{item.item}</span>
                    <Badge className={getStatusColor(item.status)}>
                      {item.status}
                    </Badge>
                  </div>
                  <span className="font-medium text-success">Save ${item.savings}</span>
                </div>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Current Stock</p>
                    <p className="font-medium">{item.currentStock} units</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Optimal Stock</p>
                    <p className="font-medium">{item.optimalStock} units</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Reorder Point</p>
                    <p className="font-medium">{item.reorderPoint} units</p>
                  </div>
                </div>
                <Progress 
                  value={(item.currentStock / item.optimalStock) * 100} 
                  className="h-2 mt-3"
                />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Profitability Scenarios and AI Insights */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Profitability Scenarios</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {profitabilityScenarios.map((scenario, index) => (
                <div key={index} className="p-4 bg-muted/30 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">{scenario.scenario}</span>
                    <Badge 
                      variant={
                        scenario.recommendation === 'Highly Recommended' ? 'default' :
                        scenario.recommendation === 'Recommended' ? 'secondary' :
                        'outline'
                      }
                    >
                      {scenario.recommendation}
                    </Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm mb-2">
                    <div>
                      <p className="text-muted-foreground">Revenue Impact</p>
                      <p className="font-medium text-success">{scenario.revenueImpact}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Profit Impact</p>
                      <p className="font-medium text-success">{scenario.profitImpact}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">
                      Demand: {scenario.demandImpact}
                    </span>
                    <span className="text-muted-foreground">
                      Confidence: {scenario.confidence}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Zap className="h-5 w-5 mr-2" />
              AI Insights & Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {aiInsights.map((insight, index) => (
                <div key={index} className="p-4 bg-muted/30 rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <AlertCircle className="h-4 w-4 text-chart-primary" />
                      <span className="font-medium text-sm">{insight.type}</span>
                    </div>
                    <Badge variant="outline" className={getImpactColor(insight.impact)}>
                      {insight.impact}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{insight.insight}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground">{insight.action}</span>
                    <span className="text-xs text-muted-foreground">{insight.confidence}% confidence</span>
                  </div>
                  <Progress value={insight.confidence} className="h-1 mt-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};