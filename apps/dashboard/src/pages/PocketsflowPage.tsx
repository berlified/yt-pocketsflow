import { useState } from "react";
import { Zap, Rocket, CheckCircle, AlertCircle, Loader2, ExternalLink, DollarSign, TrendingUp, Users, Settings, Globe, CreditCard, Zap as ZapIcon, Shield, Database, Wifi, Link as LinkIcon } from "lucide-react";
import { Card, CardContent } from "../components/ui/Card";

const mockDeploy = {
  product: {
    id: "prod_abc123",
    name: "AI-Powered Notion System: Build Your Second Brain in 14 Days",
    type: "digital_download",
    price: 297,
    currency: "USD",
    status: "published",
    product_page_url: "https://notionmastery.pocketsflow.com/ai-powered-notion-system",
    checkout_url: "https://checkout.pocketsflow.com/prod_abc123",
    created_at: "2026-12-08T15:30:00Z",
  },
  variants: [
    { id: "var_entry", name: "Self-Study", price: 97, is_default: false },
    { id: "var_core", name: "Guided Implementation", price: 297, is_default: true },
    { id: "var_premium", name: "Done-With-You", price: 997, is_default: false },
  ],
  payment_plans: [
    { name: "Pay in Full", amount: 297, installments: 1 },
    { name: "2 Payments", amount: 155, installments: 2, interval: "monthly" },
    { name: "3 Payments", amount: 105, installments: 3, interval: "monthly" },
  ],
  discounts: [
    { id: "disc_launch30", code: "LAUNCH30", type: "percentage", value: 30, applies_to: ["var_core", "var_premium"], expires_at: "2026-12-15T23:59:59Z", usage_limit: 100, status: "active" },
  ],
  upsells: [
    { id: "upsell_creator_os", trigger_product_id: "prod_abc123", upsell_product_id: "prod_def456", discount_percent: 20, position: "post_purchase", status: "active" },
  ],
  order_bump: {
    id: "bump_creator_os", product_id: "prod_abc123", bump_product_id: "prod_def456", discount_percent: 15, position: "checkout", status: "active"
  },
  webhooks: [
    { id: "wh_fulfillment", url: "https://notionmastery.com/webhooks/pocketsflow", events: ["order.completed", "order.refunded", "subscription.created", "subscription.cancelled"], status: "active" },
  ],
  email_campaign: {
    id: "camp_launch_5", name: "Launch Sequence: 5 Email Nurture", status: "active",
    sequence: [
      { step: 1, template: "launch_email_1_pain", delay_hours: 0 },
      { step: 2, template: "launch_email_2_agitation", delay_hours: 24 },
      { step: 3, template: "launch_email_3_solution", delay_hours: 48 },
      { step: 4, template: "launch_email_4_proof", delay_hours: 72 },
      { step: 5, template: "launch_email_5_urgency", delay_hours: 96 },
    ],
  },
  delivered_files: [
    { name: "Course Curriculum", file_id: "file_abc123", access_level: "purchased" },
    { name: "Module 1 Slides", file_id: "file_def456", access_level: "purchased" },
    { name: "Notion Templates", file_id: "file_ghi789", access_level: "purchased" },
    { name: "AI Prompts", file_id: "file_jkl012", access_level: "purchased" },
    { name: "Workbooks", file_id: "file_mno345", access_level: "purchased" },
  ],
  links: {
    product_page: "https://notionmastery.pocketsflow.com/ai-powered-notion-system",
    checkout: "https://checkout.pocketsflow.com/prod_abc123",
    checkout_with_discount: "https://checkout.pocketsflow.com/prod_abc123?discount=LAUNCH30",
    variant_core: "https://checkout.pocketsflow.com/var_core?discount=LAUNCH30",
    variant_premium: "https://checkout.pocketsflow.com/var_premium?discount=LAUNCH30",
  },
  analytics: {
    dashboard_url: "https://app.pocketsflow.com/analytics/products/prod_abc123",
    revenue_url: "https://app.pocketsflow.com/analytics/revenue",
    customers_url: "https://app.pocketsflow.com/customers",
  },
  management: {
    dashboard_url: "https://app.pocketsflow.com/products/prod_abc123",
    payouts_url: "https://app.pocketsflow.com/payouts",
    settings_url: "https://app.pocketsflow.com/settings",
  },
};

const steps = [
  { id: 1, label: "Create Product", tool: "create_product", status: "completed" },
  { id: 2, label: "Create Variants", tool: "create_product_variant", status: "completed" },
  { id: 3, label: "Upload Files", tool: "create_product_file", status: "completed" },
  { id: 4, label: "Create Discount", tool: "create_discount", status: "completed" },
  { id: 4, label: "Configure Upsells", tool: "create_upsell", status: "completed" },
  { id: 5, label: "Configure Order Bump", tool: "create_order_bump", status: "completed" },
  { id: 6, label: "Create Webhook", tool: "create_webhook", status: "completed" },
  { id: 7, label: "Setup Email Sequence", tool: "send_email_campaign", status: "completed" },
  { id: 8, label: "Publish Product", tool: "publish_product", status: "completed" },
];

export function PocketsflowPage() {
  const [status, setStatus] = useState<"idle" | "running" | "completed" | "error">("completed");
  const [deploy, setDeploy] = useState<any>(mockDeploy);
  const [activeTab, setActiveTab] = useState<"overview" | "links" | "config" | "analytics" | "deploy">("overview");

  const handleDeploy = async () => {
    setStatus("running");
    setDeploy(null);
    // Simulate deployment
    setTimeout(() => {
      setDeploy(mockDeploy);
      setStatus("completed");
    }, 3000);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    // Could add toast notification here
  };

  const tabs = [
    { id: "overview", label: "Overview", icon: Zap },
    { id: "links", label: "Links", icon: LinkIcon },
    { id: "config", label: "Config", icon: Settings },
    { id: "analytics", label: "Analytics", icon: TrendingUp },
    { id: "deploy", label: "Deploy Log", icon: Database },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
            <Zap className="w-8 h-8 text-indigo-600" />
            /pocketsflow-create
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Deploy to Pocketsflow: product pages, payments, analytics, checkout links
          </p>
        </div>
        <button onClick={handleDeploy} disabled={status === "running"} className="btn-primary">
          {status === "running" ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Rocket className="w-4 h-4 mr-2" />}
          {status === "running" ? "Deploying..." : "Deploy to Pocketsflow"}
        </button>
      </div>

      {/* MCP Connection Status */}
      <Card className="bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-green-100 dark:bg-green-900/30">
                <Shield className="w-5 h-5 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <h3 className="font-semibold text-green-900 dark:text-green-100">Pocketsflow MCP Connected</h3>
                <p className="text-green-700 dark:text-green-300 text-sm">OAuth authenticated • 305 tools available • No API keys needed</p>
              </div>
            </div>
            <span className="badge badge-success">Connected</span>
          </div>
        </CardContent>
      </Card>

      {deploy && (
        <div className="space-y-8">
          {/* Product Overview */}
          <Card className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
            <CardContent className="pt-6">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                <div>
                  <span className="badge bg-white/20 text-white mb-3">LIVE ON POCKETSFLOW</span>
                  <h2 className="text-2xl font-bold mb-2">{deploy.product.name}</h2>
                  <p className="text-indigo-100 mb-4">${deploy.product.price} • {deploy.product.status} • {new Date(deploy.product.created_at).toLocaleDateString()}</p>
                  <div className="flex flex-wrap gap-3">
                    <span className="badge bg-white/20 text-white">{deploy.product.type}</span>
                    <span className="badge bg-white/20 text-white">${deploy.product.price}</span>
                    <span className="badge bg-white/20 text-white">{deploy.variants.length} tiers</span>
                    <span className="badge bg-white/20 text-white">{deploy.payment_plans.length} payment plans</span>
                  </div>
                </div>
                <div className="flex gap-3 flex-wrap">
                  <a href={deploy.links.product_page} target="_blank" rel="noopener noreferrer" className="btn-secondary bg-white/20 text-white hover:bg-white/30">
                    <Globe className="w-4 h-4 mr-2" /> Product Page
                  </a>
                  <a href={deploy.links.checkout_with_discount} target="_blank" rel="noopener noreferrer" className="btn-primary bg-white text-indigo-600 hover:bg-white/90">
                    <CreditCard className="w-4 h-4 mr-2" /> Checkout (with LAUNCH30)
                  </a>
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
              {activeTab === "overview" && <OverviewTab deploy={deploy} />}
              {activeTab === "links" && <LinksTab deploy={deploy} />}
              {activeTab === "config" && <ConfigTab deploy={deploy} />}
              {activeTab === "analytics" && <AnalyticsTab deploy={deploy} />}
              {activeTab === "deploy" && <DeployLogTab steps={steps} />}
            </CardContent>
          </Card>

          {/* Next Step */}
          <Card className="bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
            <CardContent className="pt-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-green-900 dark:text-green-100">Product is Live! 🎉</h3>
                  <p className="text-green-700 dark:text-green-300 mt-1">
                    Copy the checkout links above and share with your audience.
                    Track sales in <a href={deploy.analytics.dashboard_url} target="_blank" rel="noopener noreferrer" className="underline">Pocketsflow Analytics</a>.
                  </p>
                </div>
                <div className="flex gap-3">
                  <button onClick={() => navigator.clipboard.writeText(deploy.links.checkout_with_discount)} className="btn-secondary">
                    <LinkIcon className="w-4 h-4 mr-2" /> Copy Checkout Link
                  </button>
                  <a href={deploy.management.dashboard_url} target="_blank" rel="noopener noreferrer" className="btn-primary">
                    <Settings className="w-4 h-4 mr-2" /> Open Dashboard
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

function OverviewTab({ deploy }: any) {
  return (
    <div className="space-y-8">
      {/* Key Links */}
      <div className="grid gap-4 md:grid-cols-4">
        <LinkCard label="Product Page" url={deploy.links.product_page} icon={Globe} color="text-blue-600 bg-blue-100 dark:bg-blue-900/30" description="Full sales page with curriculum" />
        <LinkCard label="Checkout (Main)" url={deploy.links.checkout_with_discount} icon={CreditCard} color="text-green-600 bg-green-100 dark:bg-green-900/30" description="With LAUNCH30 auto-applied" />
        <LinkCard label="Guided Tier" url={deploy.links.variant_core} icon={Zap} color="text-indigo-600 bg-indigo-100 dark:bg-indigo-900/30" description="$297 → $208 with LAUNCH30" />
        <LinkCard label="Premium Tier" url={deploy.links.variant_premium} icon={ZapIcon} color="text-purple-600 bg-purple-100 dark:bg-purple-900/30" description="$997 → $698 with LAUNCH30" />
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Price (Core)" value={`$${deploy.product.price}`} icon={DollarSign} color="text-green-600 bg-green-100 dark:bg-green-900/30" />
        <StatCard label="Variants" value={deploy.variants.length} icon={Layers} color="text-indigo-600 bg-indigo-100 dark:bg-indigo-900/30" />
        <StatCard label="Payment Plans" value={deploy.payment_plans.length} icon={CreditCard} color="text-blue-600 bg-blue-100 dark:bg-blue-900/30" />
        <StatCard label="Discount Active" value="Yes" icon={CheckCircle} color="text-amber-600 bg-amber-100 dark:bg-amber-900/30" />
      </div>

      {/* Funnel Setup */}
      <div className="grid gap-6 lg:grid-cols-3">
        <FeatureCard title="Order Bump" description="Creator OS at $40 (15% off) on checkout page" icon={Plus} color="text-green-600" status="Active" />
        <FeatureCard title="Post-Purchase Upsell" description="Creator OS at $38 (20% off) after purchase" icon={ArrowUpRight} color="text-indigo-600" status="Active" />
        <FeatureCard title="Launch Discount" description="LAUNCH30 = 30% off Guided & Premium tiers" icon={Tag} color="text-amber-600" status="Expires Dec 15" />
      </div>

      {/* Delivered Files */}
      <Card>
        <CardContent className="pt-6">
          <h3 className="font-semibold mb-4 flex items-center gap-2"><Database className="w-5 h-5" /> Delivered Files ({deploy.delivered_files.length})</h3>
          <div className="space-y-2">
            {deploy.delivered_files.map((f: any, i: number) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-gray-500" />
                  <div>
                    <p className="font-medium">{f.name}</p>
                    <p className="text-sm text-gray-500">Access: {f.access_level}</p>
                  </div>
                </div>
                <span className="badge badge-success">{f.file_id}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function LinksTab({ deploy }: any) {
  const allLinks = [
    { label: "Product Page", url: deploy.links.product_page, description: "Full sales page with curriculum, reviews, FAQ", icon: Globe },
    { label: "Checkout (LAUNCH30)", url: deploy.links.checkout_with_discount, description: "Main checkout with 30% discount auto-applied", icon: CreditCard },
    { label: "Self-Study ($97)", url: deploy.links.checkout.replace("prod_abc123", "var_entry") + "?discount=LAUNCH30", description: "Entry tier checkout", icon: Zap },
    { label: "Guided ($297→$208)", url: deploy.links.variant_core, description: "Core tier with 30% discount", icon: Zap },
    { label: "Premium ($997→$698)", url: deploy.links.variant_premium, description: "Premium tier with 30% discount", icon: ZapIcon },
    { label: "Analytics Dashboard", url: deploy.analytics.dashboard_url, description: "Revenue, conversion, customer metrics", icon: TrendingUp },
    { label: "Product Management", url: deploy.management.dashboard_url, description: "Edit product, variants, settings", icon: Settings },
    { label: "Payouts", url: deploy.management.payouts_url, description: "Withdraw earnings", icon: DollarSign },
  ];

  return (
    <div className="space-y-4">
      <p className="text-gray-500 dark:text-gray-400">Copy any link to share. All checkout links have LAUNCH30 pre-applied where applicable.</p>
      <div className="space-y-2">
        {allLinks.map((link, i) => (
          <LinkRow key={i} {...link} />
        ))}
      </div>
    </div>
  );
}

function ConfigTab({ deploy }: any) {
  return (
    <div className="space-y-8">
      {/* Variants */}
      <Card>
        <CardContent className="pt-6">
          <h3 className="font-semibold mb-4 flex items-center gap-2"><Layers className="w-5 h-5" /> Pricing Variants ({deploy.variants.length})</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-sm text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-gray-700">
                  <th className="pb-3 font-medium">Variant</th>
                  <th className="pb-3 font-medium">Price</th>
                  <th className="pb-3 font-medium">Default</th>
                  <th className="pb-3 font-medium">Position</th>
                </tr>
              </thead>
              <tbody>
                {deploy.variants.map((v: any, i: number) => (
                  <tr key={i} className="border-b border-gray-100 dark:border-gray-800">
                    <td className="py-3 font-medium">{v.name}</td>
                    <td className="py-3">${v.price}</td>
                    <td className="py-3">{v.is_default ? <CheckCircle className="w-5 h-5 text-green-500" /> : "—"}</td>
                    <td className="py-3">{i + 1}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Payment Plans */}
      <Card>
        <CardContent className="pt-6">
          <h3 className="font-semibold mb-4 flex items-center gap-2"><CreditCard className="w-5 h-5" /> Payment Plans</h3>
          <ul className="space-y-2">
            {deploy.payment_plans.map((p: any, i: number) => (
              <li key={i} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700">
                <div>
                  <p className="font-medium">{p.name}</p>
                  <p className="text-sm text-gray-500">{p.installments} payment{p.installments > 1 ? "s" : ""} of ${p.amount} {p.interval ? `(${p.interval})` : ""}</p>
                </div>
                <span className="badge badge-info">${p.amount * p.installments} total</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Discounts */}
      <Card>
        <CardContent className="pt-6">
          <h3 className="font-semibold mb-4 flex items-center gap-2"><Tag className="w-5 h-5" /> Active Discounts</h3>
          <div className="space-y-2">
            {deploy.discounts.map((d: any, i: number) => (
              <div key={i} className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-lg font-bold text-indigo-600 dark:text-indigo-400">{d.code}</span>
                    <span className={`badge ${d.type === "percentage" ? "badge-info" : "badge-success"}`}>{d.value}% off</span>
                    <span className="badge badge-success">{d.status}</span>
                  </div>
                  <span className="text-sm text-gray-500">Expires: {new Date(d.expires_at).toLocaleDateString()}</span>
                </div>
                <div className="text-sm text-gray-500">
                  Applies to: {d.applies_to.join(", ")} • Limit: {d.usage_limit} uses
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Upsells & Order Bump */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardContent className="pt-6">
            <h3 className="font-semibold mb-4 flex items-center gap-2"><ArrowUpRight className="w-5 h-5" /> Upsells</h3>
            <div className="space-y-2">
              {deploy.upsells.map((u: any, i: number) => (
                <div key={i} className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Post-Purchase Upsell</p>
                      <p className="text-sm text-gray-500">{u.discount_percent}% off</p>
                    </div>
                    <span className="badge badge-success">{u.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <h3 className="font-semibold mb-4 flex items-center gap-2"><Plus className="w-5 h-5" /> Order Bump</h3>
            {deploy.order_bump && (
              <div className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Checkout Order Bump</p>
                    <p className="text-sm text-gray-500">{deploy.order_bump.discount_percent}% off • Position: {deploy.order_bump.position}</p>
                  </div>
                  <span className="badge badge-success">{deploy.order_bump.status}</span>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Webhooks */}
      <Card>
        <CardContent className="pt-6">
          <h3 className="font-semibold mb-4 flex items-center gap-2"><Wifi className="w-5 h-5" /> Webhooks</h3>
          <div className="space-y-2">
            {deploy.webhooks.map((w: any, i: number) => (
              <div key={i} className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="font-mono text-sm">{w.url}</p>
                    <p className="text-sm text-gray-500">{w.events.join(", ")}</p>
                  </div>
                  <span className="badge badge-success">{w.status}</span>
                </div>
                <p className="text-sm text-gray-500 font-mono">Secret: {w.secret}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Email Campaign */}
      <Card>
        <CardContent className="pt-6">
          <h3 className="font-semibold mb-4 flex items-center gap-2"><Mail className="w-5 h-5" /> Email Campaign</h3>
          <div className="space-y-2">
            <div className="p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700">
              <p className="font-medium">{deploy.email_campaign.name}</p>
              <p className="text-sm text-gray-500">Status: {deploy.email_campaign.status}</p>
            </div>
            <div className="space-y-2">
              {deploy.email_campaign.sequence.map((s: any) => (
                <div key={s.step} className="flex items-center gap-4 p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700">
                  <span className="badge badge-info">Step {s.step}</span>
                  <span className="font-medium">{s.template}</span>
                  <span className="text-sm text-gray-500">Delay: {s.delay_hours}h</span>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function AnalyticsTab({ deploy }: any) {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Revenue" value="$0" icon={DollarSign} color="text-green-600 bg-green-100 dark:bg-green-900/30" />
        <StatCard label="Orders" value="0" icon={ShoppingCart} color="text-blue-600 bg-blue-100 dark:bg-blue-900/30" />
        <StatCard label="Conversion" value="0%" icon={TrendingUp} color="text-indigo-600 bg-indigo-100 dark:bg-indigo-900/30" />
        <StatCard label="Customers" value="0" icon={Users} color="text-purple-600 bg-purple-100 dark:bg-purple-900/30" />
      </div>

      <Card>
        <CardContent className="pt-6">
          <h3 className="font-semibold mb-4">Analytics Dashboard</h3>
          <p className="text-gray-500 dark:text-gray-400 mb-4">
            Real-time analytics available in your Pocketsflow dashboard.
          </p>
          <div className="grid gap-4 md:grid-cols-3">
            <a href={deploy.analytics.dashboard_url} target="_blank" rel="noopener noreferrer" className="btn-secondary w-full">
              <TrendingUp className="w-4 h-4 mr-2" /> Product Analytics
            </a>
            <a href={deploy.analytics.revenue_url} target="_blank" rel="noopener noreferrer" className="btn-secondary w-full">
              <DollarSign className="w-4 h-4 mr-2" /> Revenue Analytics
            </a>
            <a href={deploy.analytics.customers_url} target="_blank" rel="noopener noreferrer" className="btn-secondary w-full">
              <Users className="w-4 h-4 mr-2" /> Customer Analytics
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function DeployLogTab({ steps }: any) {
  return (
    <div className="space-y-4">
      <p className="text-gray-500 dark:text-gray-400">Each step required your confirmation before execution.</p>
      <div className="space-y-3">
        {steps.map((step: any) => (
          <div key={step.id} className="flex items-center gap-4 p-4 rounded-lg bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step.status === "completed" ? "bg-green-100 dark:bg-green-900/30" : "bg-gray-100 dark:bg-gray-800"}`}>
              {step.status === "completed" ? <CheckCircle className="w-5 h-5 text-green-500" /> : <Loader2 className="w-5 h-5 text-gray-400 animate-spin" />}
            </div>
            <div className="flex-1">
              <p className="font-medium">{step.label}</p>
              <p className="text-sm text-gray-500 font-mono">{step.tool}</p>
            </div>
            <span className={`badge ${step.status === "completed" ? "badge-success" : "badge-warning"}`}>
              {step.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Helper Components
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

function LinkCard({ label, url, icon: Icon, color, description }: any) {
  return (
    <Card className="hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors cursor-pointer" onClick={() => window.open(url, "_blank")}>
      <CardContent className="pt-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
            <p className="font-medium text-gray-900 dark:text-white truncate mt-1">{url}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{description}</p>
          </div>
          <a href={url} target="_blank" rel="noopener noreferrer" className={`p-3 rounded-xl ${color}`}>
            <Icon className="w-6 h-6" />
          </a>
        </div>
      </CardContent>
    </Card>
  );
}

function LinkRow({ label, url, description, icon: Icon }: any) {
  return (
    <div className="flex items-center gap-4 p-4 rounded-lg bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700">
      <div className="p-2 rounded-lg bg-indigo-100 dark:bg-indigo-900/30">
        <icon className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-medium truncate">{label}</p>
        <p className="text-sm text-gray-500 truncate">{description}</p>
      </div>
      <div className="flex items-center gap-2">
        <span className="font-mono text-sm text-gray-500 truncate max-w-[300px]">{url}</span>
        <button onClick={() => navigator.clipboard.writeText(url)} className="btn-ghost p-2">
          <Copy className="w-4 h-4" />
        </button>
        <a href={url} target="_blank" rel="noopener noreferrer" className="btn-ghost p-2">
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}

function FeatureCard({ title, description, icon: Icon, color, status }: any) {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex items-start gap-4">
          <div className={`p-3 rounded-xl ${color} bg-opacity-10`}>
            <Icon className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-semibold">{title}</h3>
              <span className="badge badge-success">{status}</span>
            </div>
            <p className="text-gray-500 dark:text-gray-400 mt-1">{description}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// Missing imports
import { Mail, Copy, Tag, Plus, Layers, ShoppingCart, TrendingUp, Users, Clock, FileText, Database, Sparkles, ArrowRight, FolderOpen, Wifi, Mail as MailIcon, Share2, ShoppingCart as Cart, ExternalLink, Globe, CreditCard, Zap as ZapIcon, Shield, ArrowUpRight, Tag, Layers, Mail, Copy, Tag, Plus, Layers, ShoppingCart, TrendingUp, Users, Clock, FileText, Database, Sparkles, ArrowRight, FolderOpen, Wifi } from "lucide-react";