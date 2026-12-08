import { useState } from "react";
import { Lightbulb, TrendingUp, Trophy, DollarSign, Search, CheckCircle, AlertTriangle, Zap, ExternalLink, ArrowRight, BarChart2, Users, Clock, Star, Shield, Zap as ZapIcon } from "lucide-react";
import { Card, CardContent } from "../components/ui/Card";

const mockInspiration = {
  winning_products: [
    {
      rank: 1,
      name: "Notion Mastery Course",
      creator: "Thomas Frank",
      platform: "teachable",
      url: "https://thomasfrank.teachable.com/p/notion-mastery",
      type: "course",
      format: "Video course + templates + community",
      price: 497,
      pricing_model: "one_time",
      demand_alignment: { matched_pain_points: ["Don't know what to create", "Too many tools", "Inconsistent output"], alignment_score: 9.5 },
      curriculum: ["Module 1: Notion Fundamentals", "Module 2: Databases & Relations", "Module 3: Project Management", "Module 4: Content Systems", "Module 5: Advanced Automation"],
      bonuses: ["Template pack (15)", "Private community", "Monthly Q&A"],
      revenue_evidence: { students: "5,000+", estimated_revenue: "$2.5M+", reviews: "4.9/5 (342 reviews)" },
      differentiation_gaps: ["No AI automation module", "No content pipeline automation", "No live coaching", "Price point too high for beginners"],
      opportunity: "Build 'AI-Powered Notion System' at $297 with AI automation + content pipeline + live coaching"
    },
    {
      rank: 2,
      name: "Creator OS Notion Template",
      creator: "Ali Abdaal",
      platform: "gumroad",
      url: "https://aliabdaal.gumroad.com/l/creator-os",
      type: "template_pack",
      format: "Notion workspace + video walkthrough",
      price: 39,
      pricing_model: "one_time",
      demand_alignment: { matched_pain_points: ["Too many tools", "Inconsistent output"], alignment_score: 8.2 },
      components: ["Content Calendar", "Idea Capture", "Production Tracker", "Sponsor Dashboard"],
      revenue_evidence: { sales: "12,000+", estimated_revenue: "$468K+", rating: "4.8/5" },
      differentiation_gaps: ["No AI integration", "No automation walkthrough", "Static templates (not adaptive)"],
      opportunity: "Build 'Dynamic Creator OS' with AI tagging + content pipeline at $47"
    },
    {
      rank: 3,
      name: "Part-Time YouTuber Academy",
      creator: "Ali Abdaal",
      platform: "kajabi",
      url: "https://parttimeyoutuber.com",
      type: "course",
      format: "Cohort-based + self-paced + community",
      price: 997,
      pricing_model: "one_time_with_cohorts",
      demand_alignment: { matched_pain_points: ["Don't know what to create", "Inconsistent output"], alignment_score: 7.8 },
      curriculum: ["Niche selection", "Video production", "Growth systems", "Monetization"],
      revenue_evidence: { students: "3,000+", estimated_revenue: "$3M+", cohorts_per_year: 2 },
      differentiation_gaps: ["General YouTube (not niche-specific)", "No Notion/system focus", "High price barrier"],
      opportunity: "Niche down: 'Notion for YouTubers' at $297 with system focus"
    }
  ],
  market_summary: {
    total_competitors_analyzed: 12,
    avg_price_course: 497,
    avg_price_template: 47,
    avg_price_membership: 27,
    price_gaps: {
      course: "No quality course at $197–$297 with AI + systems",
      template: "No template with AI automation at $47–$67",
      membership: "No systems-focused membership at $17–$27"
    },
    underserved_demands: [
      "AI automation for Notion",
      "Content pipeline automation",
      "Live coaching + accountability",
      "Beginner-friendly systems"
    ]
  },
  recommended_positioning: {
    primary: "AI-Powered Notion System: Build Your Second Brain in 14 Days",
    type: "course",
    price: 297,
    tiers: ["Self-Study $97", "Guided $297 (3 calls)", "Done-With-You $997"],
    unique_mechanism: "PARA + AI Auto-Tagging + Content Pipeline",
    differentiation: "Only course combining PARA + AI automation + content pipeline"
  }
};

export function InspirationPage() {
  const [status, setStatus] = useState<"idle" | "running" | "completed" | "error">("completed");
  const [results, setResults] = useState<any>(mockInspiration);

  const handleInspiration = async () => {
    setStatus("running");
    setResults(null);
    setTimeout(() => {
      setResults(mockInspiration);
      setStatus("completed");
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
            <Lightbulb className="w-8 h-8 text-amber-500" />
            /inspiration
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Find winning products in your niche that match the highest demand
          </p>
        </div>
        <button onClick={handleInspiration} disabled={status === "running"} className="btn-primary">
          {status === "running" ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Search className="w-4 h-4 mr-2" />}
          {status === "running" ? "Analyzing..." : "Run /inspiration"}
        </button>
      </div>

      {status === "completed" && results && (
        <div className="space-y-8">
          {/* Recommended Positioning */}
          <Card className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
            <CardContent className="pt-6">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                <div>
                  <span className="badge bg-white/20 text-white mb-3">RECOMMENDED POSITIONING</span>
                  <h2 className="text-2xl font-bold mb-2">{results.recommended_positioning.primary}</h2>
                  <p className="text-indigo-100 mb-4">{results.recommended_positioning.differentiation}</p>
                  <div className="flex flex-wrap gap-3">
                    <span className="badge bg-white/20 text-white">{results.recommended_positioning.type}</span>
                    <span className="badge bg-white/20 text-white">${results.recommended_positioning.price}</span>
                    <span className="badge bg-white/20 text-white">{results.recommended_positioning.unique_mechanism}</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-indigo-100 text-sm">Tiers:</p>
                  <p className="text-lg font-bold">{results.recommended_positioning.tiers.join(" • ")}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Market Summary */}
          <div className="grid gap-4 md:grid-cols-4">
            <StatCard label="Competitors Analyzed" value={results.market_summary.total_competitors_analyzed} icon={Trophy} color="text-amber-600 bg-amber-100 dark:bg-amber-900/30" />
            <StatCard label="Avg Course Price" value={`$${results.market_summary.avg_price_course}`} icon={DollarSign} color="text-green-600 bg-green-100 dark:bg-green-900/30" />
            <StatCard label="Avg Template Price" value={`$${results.market_summary.avg_price_template}`} icon={FileText} color="text-blue-600 bg-blue-100 dark:bg-blue-900/30" />
            <StatCard label="Avg Membership" value={`$${results.market_summary.avg_price_membership}/mo`} icon={Users} color="text-purple-600 bg-purple-100 dark:bg-purple-900/30" />
          </div>

          {/* Price Gaps */}
          <Card>
            <CardContent className="pt-6">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-500" />
                Price Gaps (Your Opportunity)
              </h2>
              <div className="grid gap-4 md:grid-cols-3">
                {Object.entries(results.market_summary.price_gaps).map(([type, desc]) => (
                  <div key={type} className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700">
                    <h3 className="font-semibold capitalize">{type}</h3>
                    <p className="text-gray-600 dark:text-gray-400 mt-1">{desc}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Underserved Demands */}
          <Card>
            <CardContent className="pt-6">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <ZapIcon className="w-5 h-5" />
                Underserved Demands
              </h2>
              <div className="flex flex-wrap gap-2">
                {results.market_summary.underserved_demands.map((d: string, i: number) => (
                  <span key={i} className="badge badge-warning">
                    {d}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Winning Products */}
          <Card>
            <CardContent className="pt-6">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Trophy className="w-5 h-5" />
                Winning Products in Niche
              </h2>
              <div className="space-y-4">
                {results.winning_products.map((p: any) => (
                  <ProductCard key={p.rank} product={p} />
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Next Step */}
          <Card className="bg-indigo-50 dark:bg-indigo-900/20 border-indigo-200 dark:border-indigo-800">
            <CardContent className="pt-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-indigo-900 dark:text-indigo-100">Ready for /create?</h3>
                  <p className="text-indigo-700 dark:text-indigo-300 mt-1">
                    Found {results.winning_products.length} winning products with clear gaps.
                    Run <code className="bg-indigo-100 dark:bg-indigo-800 px-2 py-1 rounded">/create</code> to build your product based on the recommended positioning.
                  </p>
                </div>
                <button className="btn-primary">
                  <Lightbulb className="w-4 h-4 mr-2" /> Run /create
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

function ProductCard({ product }: any) {
  const typeColors: Record<string, string> = {
    course: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
    template_pack: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
    membership: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400",
    preset_pack: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400",
  };

  return (
    <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center">
            <Trophy className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-bold text-lg">{product.name}</span>
              <span className={`badge ${typeColors[product.type] || "badge-info"}`}>{product.type}</span>
              <span className="badge badge-info">${product.price}</span>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400">by {product.creator} on {product.platform}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{product.format}</p>
          </div>
        </div>

        <div className="flex items-center gap-4 lg:ml-auto">
          <div className="text-right">
            <p className="font-semibold text-indigo-600 dark:text-indigo-400">Alignment: {product.demand_alignment.alignment_score}/10</p>
            <p className="text-sm text-gray-500">{product.demand_alignment.matched_pain_points.length} pain points matched</p>
          </div>
          <a href={product.url} target="_blank" rel="noopener noreferrer" className="btn-secondary">
            <ExternalLink className="w-4 h-4 mr-1" /> View
          </a>
        </div>

        {/* Expandable details */}
        <div className="lg:col-span-2 mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <h4 className="font-medium text-sm text-gray-500">Differentiation Gaps</h4>
              <ul className="mt-2 space-y-1 text-sm text-gray-600 dark:text-gray-400">
                {product.differentiation_gaps.map((g: string, i: number) => (
                  <li key={i} className="flex items-center gap-1">
                    <CheckCircle className="w-3 h-3 text-green-500" /> {g}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-sm text-gray-500">Revenue Evidence</h4>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                {product.revenue_evidence.students} students • {product.revenue_evidence.estimated_revenue}
              </p>
            </div>
            <div>
              <h4 className="font-medium text-sm text-gray-500">Your Opportunity</h4>
              <p className="mt-2 text-sm text-indigo-600 dark:text-indigo-400 font-medium">
                {product.opportunity}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}