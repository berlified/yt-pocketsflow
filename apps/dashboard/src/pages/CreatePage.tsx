import { useState } from "react";
import { Rocket, FileText, Download, Zap, Loader2, CheckCircle, AlertCircle, Zap as ZapIcon, Settings, Layers, Video, BookOpen, Database, Sparkles, ArrowRight, FolderOpen } from "lucide-react";
import { Card, CardContent } from "../components/ui/Card";

const mockCreateOutput = {
  product_package: {
    course: {
      curriculum: [
        { module: 1, title: "Foundation: Capture Everything", lessons: 4, duration: 45, outcome: "Universal capture system" },
        { module: 2, title: "Organize: PARA + AI Tagging", lessons: 5, duration: 62, outcome: "Auto-organizing workspace" },
        { module: 3, title: "Distill: Progressive Summarization", lessons: 3, duration: 38, outcome: "Reusable content blocks" },
        { module: 4, title: "Express: Content Pipeline Automation", lessons: 6, duration: 71, outcome: "10x content output" },
        { module: 5, title: "Advanced: Databases & Dashboards", lessons: 4, duration: 55, outcome: "Custom command center" },
        { module: 6, title: "Maintain: Weekly Review System", lessons: 2, duration: 28, outcome: "Sustainable habit" },
      ],
      slides: ["module-01-foundation.pdf", "module-02-organize.pdf", "module-03-distill.pdf", "module-04-express.pdf", "module-05-advanced.pdf", "module-06-maintain.pdf"],
      scripts: ["module-01-lesson-01.md", "module-01-lesson-02.md", "module-02-lesson-01.md"],
      workbooks: ["module-01-workbook.pdf", "module-02-workbook.pdf"],
      notion_templates: ["PARA-System.txt", "Content-Calendar.txt", "Project-Tracker.txt", "Content-Pipeline.txt"],
      ai_prompts: ["auto-tagging-prompts.txt", "content-pipeline-prompts.txt", "repurposing-prompts.txt"],
    },
    marketing: {
      sales_page: "sales-page.mdx",
      email_sequence: ["email-1-pain.md", "email-2-agitation.md", "email-3-solution.md", "email-4-proof.md", "email-5-urgency.md"],
      social_posts: ["x-thread-1.md", "linkedin-post-1.md", "threads-carousel-1.md", "instagram-reel-script.md"],
      checkout: ["order-bump-copy.md", "upsell-page-copy.md", "thank-you-page.md"],
    },
    bonuses: ["sponsor-tracker-template/", "course-builder-template/", "affiliate-manager-template/"],
    delivery: ["access-instructions.md", "welcome-email.md", "FAQ.md"],
    metadata: "metadata.json",
  },
  tiers: {
    entry: { name: "Self-Study", price: 97, includes: ["Course access", "Templates", "Community"] },
    core: { name: "Guided Implementation", price: 297, includes: ["Entry", "3 coaching calls", "Template review"] },
    premium: { name: "Done-With-You", price: 997, includes: ["Core", "4 1-on-1 sessions", "Custom build"] },
  },
};

export function CreatePage() {
  const [status, setStatus] = useState<"idle" | "running" | "completed" | "error">("completed");
  const [results, setResults] = useState<any>(mockCreateOutput);
  const [activeTab, setActiveTab] = useState<"overview" | "course" | "marketing" | "bonuses" | "delivery" | "metadata">("overview");

  const handleCreate = async () => {
    setStatus("running");
    setResults(null);
    setTimeout(() => {
      setResults(mockCreateOutput);
      setStatus("completed");
    }, 2000);
  };

  const tabs = [
    { id: "overview", label: "Overview", icon: Zap },
    { id: "course", label: "Course Assets", icon: BookOpen },
    { id: "marketing", label: "Marketing", icon: ZapIcon },
    { id: "bonuses", label: "Bonuses", icon: Sparkles },
    { id: "delivery", label: "Delivery", icon: Download },
    { id: "metadata", label: "Metadata", icon: Settings },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
            <Rocket className="w-8 h-8 text-orange-500" />
            /create
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Build the digital product: curriculum, assets, marketing, bonuses — ready for Pocketsflow
          </p>
        </div>
        <button onClick={handleCreate} disabled={status === "running"} className="btn-primary">
          {status === "running" ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Rocket className="w-4 h-4 mr-2" />}
          {status === "running" ? "Generating..." : "Run /create"}
        </button>
      </div>

      {status === "completed" && results && (
        <div className="space-y-8">
          {/* Product Summary */}
          <Card className="bg-gradient-to-r from-orange-500 to-red-500 text-white">
            <CardContent className="pt-6">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                <div>
                  <span className="badge bg-white/20 text-white mb-3">PRODUCT PACKAGE READY</span>
                  <h2 className="text-2xl font-bold mb-2">AI-Powered Notion System</h2>
                  <p className="text-orange-100 mb-4">PARA + AI Auto-Tagging + Content Pipeline</p>
                  <div className="flex flex-wrap gap-3">
                    <span className="badge bg-white/20 text-white">Course</span>
                    <span className="badge bg-white/20 text-white">$297 Core</span>
                    <span className="badge bg-white/20 text-white">3 Tiers</span>
                    <span className="badge bg-white/20 text-white">Ready for Pocketsflow</span>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button className="btn-secondary bg-white/20 text-white hover:bg-white/30">
                    <Download className="w-4 h-4 mr-2" /> Download Package
                  </button>
                  <button className="btn-primary bg-white text-orange-500 hover:bg-white/90">
                    <ArrowRight className="w-4 h-4 ml-2" /> Deploy to Pocketsflow
                  </button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tabs */}
          <Card>
            <div className="border-b border-gray-200 dark:border-gray-700">
              <nav className="flex gap-1 p-2" role="tablist">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                      activeTab === tab.id
                        ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400"
                        : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                    }`}
                  >
                    <tab.icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                ))}
              </nav>
            </div>

            <CardContent className="pt-6">
              {activeTab === "overview" && <OverviewTab data={results} />}
              {activeTab === "course" && <CourseTab data={results.product_package.course} />}
              {activeTab === "marketing" && <MarketingTab data={results.product_package.marketing} />}
              {activeTab === "bonuses" && <BonusesTab data={results.product_package.bonuses} />}
              {activeTab === "delivery" && <DeliveryTab data={results.product_package.delivery} />}
              {activeTab === "metadata" && <MetadataTab data={results.product_package.metadata} />}
            </CardContent>
          </Card>

          {/* Next Step */}
          <Card className="bg-indigo-50 dark:bg-indigo-900/20 border-indigo-200 dark:border-indigo-800">
            <CardContent className="pt-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-indigo-900 dark:text-indigo-100">Ready for /pocketsflow?</h3>
                  <p className="text-indigo-700 dark:text-indigo-300 mt-1">
                    Product package generated with all assets, marketing copy, and metadata.json.
                    Run <code className="bg-indigo-100 dark:bg-indigo-800 px-2 py-1 rounded">/pocketsflow-create</code> to deploy live.
                  </p>
                </div>
                <button className="btn-primary">
                  <Rocket className="w-4 h-4 mr-2" /> Run /pocketsflow-create
                </button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

function OverviewTab({ data }: any) {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Modules" value={data.product_package.course.curriculum.length} icon={BookOpen} color="text-indigo-600 bg-indigo-100 dark:bg-indigo-900/30" />
        <StatCard label="Total Lessons" value={data.product_package.course.curriculum.reduce((a: number, m: any) => a + m.lessons, 0)} icon={FileText} color="text-green-600 bg-green-100 dark:bg-green-900/30" />
        <StatCard label="Total Hours" value={Math.round(data.product_package.course.curriculum.reduce((a: number, m: any) => a + m.duration, 0) / 60)} icon={Clock} color="text-amber-600 bg-amber-100 dark:bg-amber-900/30" />
        <StatCard label="Notion Templates" value={data.product_package.course.notion_templates.length} icon={Database} color="text-purple-600 bg-purple-100 dark:bg-purple-900/30" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardContent className="pt-6">
            <h3 className="font-semibold mb-4 flex items-center gap-2"><Layers className="w-5 h-5" /> Course Structure</h3>
            <div className="space-y-3">
              {data.product_package.course.curriculum.map((m: any) => (
                <div key={m.module} className="p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Module {m.module}: {m.title}</p>
                      <p className="text-sm text-gray-500">{m.lessons} lessons • {m.duration} min • {m.outcome}</p>
                    </div>
                    <span className="badge badge-info">{Math.round(m.duration/60*10)/10}h</span>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <h3 className="font-semibold mb-4 flex items-center gap-2"><Sparkles className="w-5 h-5" /> Bonuses & Extras</h3>
            <div className="space-y-3">
              {data.product_package.bonuses.map((b: string, i: number) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700">
                  <Sparkles className="w-5 h-5 text-amber-500" />
                  <span className="font-medium">{b.replace("/", "").replace("-", " ")}</span>
                </div>
              ))}
              <div className="mt-4 p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700">
                <h4 className="font-medium">Marketing Assets</h4>
                <ul className="mt-2 space-y-1 text-sm text-gray-600 dark:text-gray-400">
                  <li>Sales page (MDX)</li>
                  <li>5-email launch sequence</li>
                  <li>10 social posts (X, LinkedIn, Threads, IG)</li>
                  <li>Checkout optimization (bump, upsell, thank-you)</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function CourseTab({ course }: any) {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Slides" value={course.slides.length} icon={FileText} color="text-blue-600 bg-blue-100 dark:bg-blue-900/30" />
        <StatCard label="Scripts" value={course.scripts.length} icon={Video} color="text-purple-600 bg-purple-100 dark:bg-purple-900/30" />
        <StatCard label="Workbooks" value={course.workbooks.length} icon={BookOpen} color="text-green-600 bg-green-100 dark:bg-green-900/30" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardContent className="pt-6">
            <h3 className="font-semibold mb-4">Slide Decks</h3>
            <ul className="space-y-2">
              {course.slides.map((s: string, i: number) => (
                <li key={i} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50">
                  <FileText className="w-5 h-5 text-blue-500" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <h3 className="font-semibold mb-4">Video Scripts</h3>
            <ul className="space-y-2">
              {course.scripts.map((s: string, i: number) => (
                <li key={i} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50">
                  <Video className="w-5 h-5 text-purple-500" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <h3 className="font-semibold mb-4">Workbooks</h3>
            <ul className="space-y-2">
              {course.workbooks.map((w: string, i: number) => (
                <li key={i} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50">
                  <BookOpen className="w-5 h-5 text-green-500" />
                  <span>{w}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <h3 className="font-semibold mb-4">Notion Templates</h3>
            <ul className="space-y-2">
              {course.notion_templates.map((t: string, i: number) => (
                <li key={i} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50">
                  <Database className="w-5 h-5 text-purple-500" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <h3 className="font-semibold mb-4">AI Prompts</h3>
            <ul className="space-y-2">
              {course.ai_prompts.map((p: string, i: number) => (
                <li key={i} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50">
                  <Sparkles className="w-5 h-5 text-amber-500" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function MarketingTab({ marketing }: any) {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Emails" value={marketing.email_sequence.length} icon={Mail} color="text-indigo-600 bg-indigo-100 dark:bg-indigo-900/30" />
        <StatCard label="Social Posts" value={marketing.social_posts.length} icon={Share2} color="text-blue-600 bg-blue-100 dark:bg-blue-900/30" />
        <StatCard label="Checkout Assets" value={marketing.checkout.length} icon={ShoppingCart} color="text-green-600 bg-green-100 dark:bg-green-900/30" />
        <StatCard label="Sales Page" value="1" icon={FileText} color="text-purple-600 bg-purple-100 dark:bg-purple-900/30" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardContent className="pt-6">
            <h3 className="font-semibold mb-4">Email Sequence (5 emails)</h3>
            <ul className="space-y-2">
              {marketing.email_sequence.map((e: string, i: number) => (
                <li key={i} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50">
                  <Mail className="w-5 h-5 text-indigo-500" />
                  <span>{e}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <h3 className="font-semibold mb-4">Social Posts</h3>
            <ul className="space-y-2">
              {marketing.social_posts.map((s: string, i: number) => (
                <li key={i} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50">
                  <Share2 className="w-5 h-5 text-blue-500" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <h3 className="font-semibold mb-4">Checkout Optimization</h3>
            <ul className="space-y-2">
              {marketing.checkout.map((c: string, i: number) => (
                <li key={i} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50">
                  <ShoppingCart className="w-5 h-5 text-green-500" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <h3 className="font-semibold mb-4">Sales Page</h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50">
                <FileText className="w-5 h-5 text-purple-500" />
                <span>{marketing.sales_page}</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function BonusesTab({ bonuses }: any) {
  return (
    <div className="space-y-4">
      {bonuses.map((b: string, i: number) => (
        <Card key={i}>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-amber-100 dark:bg-amber-900/30">
                <Sparkles className="w-6 h-6 text-amber-500" />
              </div>
              <div>
                <h3 className="font-semibold">{b.replace("/", "").replace(/-/g, " ")}</h3>
                <p className="text-sm text-gray-500">Bonus template package</p>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function DeliveryTab({ delivery }: any) {
  return (
    <div className="space-y-4">
      {delivery.map((d: string, i: number) => (
        <Card key={i}>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-green-100 dark:bg-green-900/30">
                <Download className="w-6 h-6 text-green-500" />
              </div>
              <div>
                <h3 className="font-semibold">{d}</h3>
                <p className="text-sm text-gray-500">Delivery asset</p>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function MetadataTab({ metadata }: any) {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="font-mono text-sm bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto">
          <pre>{`// ${metadata}
// Contains complete Pocketsflow product configuration:
// - Product name, description, type, pricing
// - Variants (tiers) with payment plans
// - Fulfillment files mapping
// - Checkout config (order bump, upsells)
// - Discount codes
// - Email sequence ID
// - Webhook URL
// Ready for /pocketsflow-create deployment`}</pre>
        </div>
      </CardContent>
    </Card>
  );
}

// Missing icon imports
import { Mail, Share2, ShoppingCart, Clock } from "lucide-react";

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