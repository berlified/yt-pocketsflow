import { Zap, TrendingUp, Users, DollarSign, ArrowUpRight, Clock, CheckCircle, Loader2, AlertCircle } from "lucide-react";
import { Card } from "../components/ui/Card";

const stats = [
  { label: "Channels Researched", value: "12", change: "+3 this week", icon: Zap, color: "text-indigo-600 bg-indigo-100 dark:bg-indigo-900/30" },
  { label: "Products Created", value: "8", change: "+2 this month", icon: Rocket, color: "text-green-600 bg-green-100 dark:bg-green-900/30" },
  { label: "Total Revenue", value: "$24,450", change: "+18% vs last month", icon: DollarSign, color: "text-amber-600 bg-amber-100 dark:bg-amber-900/30" },
  { label: "Active Customers", value: "1,234", change: "+156 new", icon: Users, color: "text-blue-600 bg-blue-100 dark:bg-blue-900/30" },
];

const recentActivity = [
  { id: 1, action: "Research completed", target: "@notionmastery (YouTube)", time: "2 hours ago", status: "completed" },
  { id: 2, action: "Inspiration found", target: "3 winning products in Notion niche", time: "4 hours ago", status: "completed" },
  { id: 3, action: "Product created", target: "AI-Powered Notion System", time: "1 day ago", status: "completed" },
  { id: 4, action: "Pocketsflow deploy", target: "prod_abc123 launched", time: "2 days ago", status: "completed" },
  { id: 5, action: "Research started", target: "@productivityguru (Instagram)", time: "3 days ago", status: "running" },
];

const pipeline = [
  { stage: "Research", count: 3, status: "completed", color: "bg-green-500" },
  { stage: "Inspiration", count: 2, status: "completed", color: "bg-green-500" },
  { stage: "Create", count: 1, status: "running", color: "bg-indigo-500" },
  { stage: "Pocketsflow", count: 2, status: "pending", color: "bg-gray-300 dark:bg-gray-600" },
];

export function DashboardPage() {
  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Overview of your digital product pipeline
          </p>
        </div>
        <div className="flex gap-3">
          <button className="btn-secondary">Export Report</button>
          <button className="btn-primary">
            <Zap className="w-4 h-4 mr-2" /> New Project
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <Card key={i} className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white mt-1">{stat.value}</p>
                <p className="text-sm text-green-600 dark:text-green-400 mt-1">{stat.change}</p>
              </div>
              <div className={`p-3 rounded-xl ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Pipeline + Recent Activity */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Pipeline */}
        <Card className="lg:col-span-1 p-6">
          <h2 className="text-lg font-semibold mb-4">Pipeline</h2>
          <div className="space-y-4">
            {pipeline.map((stage, i) => (
              <div key={stage.stage} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${stage.color}`} />
                  <span className="font-medium text-gray-900 dark:text-white">{stage.stage}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`badge ${stage.status === "completed" ? "badge-success" : stage.status === "running" ? "badge-warning" : "badge-info"}`}>
                    {stage.status}
                  </span>
                  <span className="text-2xl font-bold text-gray-900 dark:text-white">{stage.count}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Recent Activity */}
        <Card className="lg:col-span-2 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Recent Activity</h2>
            <Link className="text-sm text-indigo-600 hover:text-indigo-500">View all</Link>
          </div>
          <div className="space-y-3">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${
                    activity.status === "completed" ? "bg-green-100 dark:bg-green-900/30" :
                    activity.status === "running" ? "bg-indigo-100 dark:bg-indigo-900/30" :
                    "bg-gray-100 dark:bg-gray-800"
                  }`}>
                    {activity.status === "completed" && <CheckCircle className="w-4 h-4 text-green-600" />}
                    {activity.status === "running" && <Loader2 className="w-4 h-4 text-indigo-600 animate-spin" />}
                    {activity.status === "error" && <AlertCircle className="w-4 h-4 text-red-600" />}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">{activity.action}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{activity.target}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500 dark:text-gray-400">{activity.time}</p>
                  <span className={`badge ${activity.status === "completed" ? "badge-success" : activity.status === "running" ? "badge-warning" : "badge-info"}`}>
                    {activity.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
        <div className="grid gap-4 sm:grid-cols-4">
          <button className="btn-primary p-6 text-left hover:bg-indigo-700">
            <Search className="w-6 h-6 mb-2" />
            <p className="font-medium">/research</p>
            <p className="text-sm text-indigo-200 mt-1">Analyze a channel</p>
          </button>
          <button className="btn-secondary p-6 text-left hover:bg-gray-200 dark:hover:bg-gray-700">
            <Lightbulb className="w-6 h-6 mb-2" />
            <p className="font-medium">/inspiration</p>
            <p className="text-sm text-gray-500 mt-1">Find winning products</p>
          </button>
          <button className="btn-secondary p-6 text-left hover:bg-gray-200 dark:hover:bg-gray-700">
            <Rocket className="w-6 h-6 mb-2" />
            <p className="font-medium">/create</p>
            <p className="text-sm text-gray-500 mt-1">Build the product</p>
          </button>
          <button className="btn-secondary p-6 text-left hover:bg-gray-200 dark:hover:bg-gray-700">
            <Zap className="w-6 h-6 mb-2" />
            <p className="font-medium">/pocketsflow</p>
            <p className="text-sm text-gray-500 mt-1">Deploy & sell</p>
          </button>
        </div>
      </Card>
    </div>
  );
}

// Helper Link component
const Link = ({ children, className, ...props }: any) => (
  <a className={className} {...props}>{children}</a>
);