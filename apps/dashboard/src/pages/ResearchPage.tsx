import { useState } from "react";
import { Search, Zap, YouTube, Instagram, TikTok, Loader2, CheckCircle, AlertCircle, ChevronDown, FileText, BarChart2, Users, Clock, TrendingUp, AlertTriangle, Brain } from "lucide-react";
import { Card, CardContent } from "../components/ui/Card";

const PLATFORMS = [
  { id: "youtube", label: "YouTube", icon: YouTube, color: "text-red-500" },
  { id: "instagram", label: "Instagram", icon: Instagram, color: "text-pink-500" },
  { id: "tiktok", label: "TikTok", icon: TikTok, color: "text-black dark:text-white" },
];

const mockResults = {
  channel_meta: {
    platform: "youtube",
    handle: "@notionmastery",
    subscribers: 125000,
    total_views: 8400000,
    video_count: 342,
  },
  top_performing: [
    { title: "How I Automated My Notion Workflow", views: 245000, retention: 68, engagement: 4.5, pillar: "Automation", format: "Tutorial" },
    { title: "Free Notion Template: Content Calendar", views: 189000, retention: 72, engagement: 5.2, pillar: "Templates", format: "Tutorial" },
    { title: "PARA Method Deep Dive", views: 156000, retention: 65, engagement: 4.8, pillar: "Systems", format: "Deep Dive" },
    { title: "AI Notion Automation Tutorial", views: 312000, retention: 71, engagement: 6.1, pillar: "AI", format: "Tutorial" },
  ],
  content_pillars: [
    { pillar: "AI Automation", demand: 95, views: 89000, color: "bg-indigo-500" },
    { pillar: "Templates", demand: 92, views: 76000, color: "bg-green-500" },
    { pillar: "Content Systems", demand: 88, views: 65000, color: "bg-amber-500" },
    { pillar: "Tool Reviews", demand: 71, views: 42000, color: "bg-blue-500" },
    { pillar: "Behind Scenes", demand: 53, views: 28000, color: "bg-gray-500" },
  ],
  audience_demand: {
    pain_points: [
      { pain: "Too many tools, not integrated", frequency: 67, urgency: "high", wtp: "strong" },
      { pain: "Don't know what digital product to create", frequency: 54, urgency: "high", wtp: "very_strong" },
      { pain: "Inconsistent content output", frequency: 48, urgency: "medium", wtp: "medium" },
      { pain: "Can't automate repetitive tasks", frequency: 41, urgency: "medium", wtp: "strong" },
    ],
    product_requests: [
      { request: "Notion automation course", count: 234, wtp: "high" },
      { request: "Template bundle for creators", count: 189, wtp: "high" },
      { request: "Content planning system", count: 156, wtp: "medium" },
    ],
    pricing_discussions: [
      "Would pay $100+ for this template",
      "Course at $297 is fair for this value",
      "Monthly membership at $27 is reasonable",
    ],
  },
};

export function ResearchPage() {
  const [platform, setPlatform] = useState("youtube");
  const [identifier, setIdentifier] = useState("@notionmastery");
  const [status, setStatus] = useState<"idle" | "running" | "completed" | "error">("idle");
  const [results, setResults] = useState<any>(null);

  const handleResearch = async () => {
    setStatus("running");
    setResults(null);
    // Simulate API call
    setTimeout(() => {
      setResults(mockResults);
      setStatus("completed");
    }, 2000);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
            <Zap className="w-8 h-8 text-indigo-600" />
            /research
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Analyze a channel: top videos, audience demand, content gaps
          </p>
        </div>
      </div>

      {/* Input Form */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <label className="block text-sm font-medium mb-2">Platform</label>
              <div className="grid grid-cols-3 gap-2">
                {PLATFORMS.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setPlatform(p.id)}
                    className={`flex flex-col items-center gap-2 px-4 py-3 rounded-lg border-2 transition-all ${
                      platform === p.id
                        ? "border-indigo-500 bg-indigo-50 dark:bg-indigo-900/30"
                        : "border-gray-200 dark:border-gray-700 hover:border-gray-300"
                    }`}
                  >
                    <p.icon className={p.color} />
                    <span className="text-sm font-medium">{p.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Channel URL or @handle</label>
              <div className="relative">
                <input
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="https://youtube.com/@creator or @creator"
                  className="input pr-10"
                />
                <button
                  onClick={handleResearch}
                  disabled={status === "running" || !identifier}
                  className="absolute right-3 top-1/2 -translate-y-1/2 btn-primary"
                >
                  {status === "running" ? <Loader2 className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Analysis Depth</label>
              <select className="input">
                <option value="standard">Standard (50 videos)</option>
                <option value="deep">Deep (100 videos + comment analysis)</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Results */}
      {status === "completed" && results && (
        <div className="space-y-8">
          {/* Channel Overview */}
          <div className="grid gap-4 md:grid-cols-4">
            <StatCard label="Subscribers" value={results.channel_meta.subscribers.toLocaleString()} icon={Users} color="text-blue-600 bg-blue-100 dark:bg-blue-900/30" />
            <StatCard label="Total Views" value={results.channel_meta.total_views.toLocaleString()} icon={TrendingUp} color="text-green-600 bg-green-100 dark:bg-green-900/30" />
            <StatCard label="Videos" value={results.channel_meta.video_count} icon={FileText} color="text-amber-600 bg-amber-100 dark:bg-amber-900/30" />
            <StatCard label="Platform" value={results.channel_meta.platform} icon={BarChart2} color="text-indigo-600 bg-indigo-100 dark:bg-indigo-900/30" />
          </div>

          {/* Top Performing Videos */}
          <Card>
            <CardContent className="pt-6">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Top Performing Videos
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-left text-sm text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-gray-700">
                      <th className="pb-3 font-medium">Title</th>
                      <th className="pb-3 font-medium">Pillar</th>
                      <th className="pb-3 font-medium">Format</th>
                      <th className="pb-3 font-medium">Views</th>
                      <th className="pb-3 font-medium">Retention</th>
                      <th className="pb-3 font-medium">Engagement</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.top_performing.map((v: any, i: number) => (
                      <tr key={i} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                        <td className="py-3 font-medium">{v.title}</td>
                        <td className="py-3"><span className="badge badge-info">{v.pillar}</span></td>
                        <td className="py-3"><span className="badge badge-secondary">{v.format}</span></td>
                        <td className="py-3">{v.views.toLocaleString()}</td>
                        <td className="py-3">{v.retention}%</td>
                        <td className="py-3">{v.engagement}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Content Pillars - Demand Heatmap */}
          <Card>
            <CardContent className="pt-6">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Brain className="w-5 h-5" />
                Content Pillars — Demand Score
              </h2>
              <div className="space-y-3">
                {results.content_pillars.map((p: any, i: number) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-48 flex items-center gap-2">
                      <div className={`w-3 h-3 rounded ${p.color}`} />
                      <span className="font-medium">{p.pillar}</span>
                    </div>
                    <div className="flex-1 h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div className={`h-full ${p.color} rounded-full transition-all duration-500`} style={{ width: `${p.demand}%` }} />
                    </div>
                    <span className="w-12 text-right font-bold text-gray-900 dark:text-white">{p.demand}/100</span>
                    <span className="w-24 text-gray-500 text-sm">{p.views.toLocaleString()} avg views</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Audience Demand */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Pain Points */}
            <Card>
              <CardContent className="pt-6">
                <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-amber-500" />
                  Top Pain Points (Ranked by WTP)
                </h2>
                <div className="space-y-3">
                  {results.audience_demand.pain_points.map((p: any, i: number) => (
                    <div key={i} className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700">
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-medium">{p.pain}</p>
                        <span className={`badge ${p.wtp === "very_strong" ? "badge-error" : p.wtp === "strong" ? "badge-warning" : "badge-info"}`}>
                          {p.wtp.replace("_", " ")}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span>Frequency: {Math.round(p.frequency * 100)}%</span>
                        <span>Urgency: {p.urgency}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Product Requests */}
            <Card>
              <CardContent className="pt-6">
                <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Zap className="w-5 h-5" />
                  Explicit Product Requests
                </h2>
                <div className="space-y-3">
                  {results.audience_demand.product_requests.map((p: any, i: number) => (
                    <div key={i} className="flex items-center justify-between p-4 rounded-lg bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700">
                      <div>
                        <p className="font-medium">{p.request}</p>
                        <p className="text-sm text-gray-500">{p.count} mentions</p>
                      </div>
                      <span className={`badge ${p.wtp === "high" ? "badge-success" : "badge-warning"}`}>
                        WTP: {p.wtp}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Pricing Discussions */}
            <Card className="lg:col-span-2">
              <CardContent className="pt-6">
                <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <DollarSign className="w-5 h-5" />
                  Pricing Discussions (from comments)
                </h2>
                <div className="flex flex-wrap gap-2">
                  {results.audience_demand.pricing_discussions.map((p: string, i: number) => (
                    <span key={i} className="badge badge-info bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400">
                      "{p}"
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Next Step */}
          <Card className="bg-indigo-50 dark:bg-indigo-900/20 border-indigo-200 dark:border-indigo-800">
            <CardContent className="pt-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-indigo-900 dark:text-indigo-100">Ready for /inspiration?</h3>
                  <p className="text-indigo-700 dark:text-indigo-300 mt-1">
                    Found {results.audience_demand.product_requests.length} explicit product requests with high WTP.
                    Run <code className="bg-indigo-100 dark:bg-indigo-800 px-2 py-1 rounded">/inspiration</code> to find winning products in this niche.
                  </p>
                </div>
                <button className="btn-primary">
                  <Zap className="w-4 h-4 mr-2" /> Run /inspiration
                </button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

function StatCard({ label, value, icon: Icon, color }: any) {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
            <p className="text-3xl font-bold text-gray-900 dark:text-white mt-1">{value}</p>
          </div>
          <div className={`p-3 rounded-xl ${color}`}>
            <Icon className="w-6 h-6" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}