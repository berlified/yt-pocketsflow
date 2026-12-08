import { useState } from "react";
import { Settings, Key, Globe, CreditCard, Zap, Shield, Bell, Palette, Database, Trash2, Save, Loader2, CheckCircle, AlertCircle, Eye, EyeOff } from "lucide-react";
import { Card, CardContent } from "../components/ui/Card";

export function SettingsPage() {
  const [activeTab, setActiveTab] = useState<"api" | "pocketsflow" | "appearance" | "notifications" | "danger">("api");
  const [saving, setSaving] = useState(false);

  const tabs = [
    { id: "api", label: "API Keys", icon: Key },
    { id: "pocketsflow", label: "Pocketsflow", icon: Globe },
    { id: "appearance", label: "Appearance", icon: Palette },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "danger", label: "Danger Zone", icon: Trash2 },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
          <Settings className="w-8 h-8 text-gray-500" />
          Settings
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Configure your dashboard, API keys, and integrations
        </p>
      </div>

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
          {activeTab === "api" && <ApiKeysTab />}
          {activeTab === "pocketsflow" && <PocketsflowTab />}
          {activeTab === "appearance" && <AppearanceTab />}
          {activeTab === "notifications" && <NotificationsTab />}
          {activeTab === "danger" && <DangerZoneTab />}
        </CardContent>
      </Card>
    </div>
  );
}

function ApiKeysTab() {
  const keys = [
    { name: "APIFY_TOKEN", label: "Apify API Token", description: "Required for /research — scraping YouTube/Instagram", required: true },
    { name: "GEMINI_API_KEY", label: "Gemini API Key", description: "Required for /research — video analysis with Gemini 4 Neon", required: true },
    { name: "ANTHROPIC_API_KEY", label: "Anthropic API Key", description: "Required for /inspiration, /create, /pocketsflow-create", required: true },
    { name: "OPENAI_API_KEY", label: "OpenAI API Key", description: "Optional — for image generation in /create", required: false },
    { name: "SERP_API_KEY", label: "SerpAPI Key", description: "Optional — for competitor search in /inspiration", required: false },
    { name: "GUMROAD_API_KEY", label: "Gumroad API Key", description: "Optional — for competitor data in /inspiration", required: false },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">API Keys</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Keys are stored in your local <code className="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded">.env</code> file. Never committed to git.
        </p>
      </div>

      <div className="space-y-4">
        {keys.map((key) => (
          <ApiKeyRow key={key.name} {...key} />
        ))}
      </div>

      <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
        <h3 className="font-medium mb-3">How to get keys</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <KeyGuide title="Apify Token" url="https://console.apify.com/account/integrations" steps={["Go to Apify Console → Account → Integrations", "Copy API Token", "Paste into .env as APIFY_TOKEN"]} />
          <KeyGuide title="Gemini API Key" url="https://aistudio.google.com/apikey" steps={["Go to Google AI Studio", "Create API Key", "Paste into .env as GEMINI_API_KEY"]} />
          <KeyGuide title="Anthropic Key" url="https://console.anthropic.com/settings/keys" steps={["Go to Anthropic Console → Settings → Keys", "Create Key", "Paste into .env as ANTHROPIC_API_KEY"]} />
          <KeyGuide title="OpenAI Key" url="https://platform.openai.com/api-keys" steps={["Go to OpenAI Platform → API Keys", "Create Key", "Paste into .env as OPENAI_API_KEY"]} />
        </div>
      </div>
    </div>
  );
}

function ApiKeyRow({ name, label, description, required }: any) {
  const [value, setValue] = useState("");
  const [show, setShow] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    setSaved(true);
    // In real app, write to .env file
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-medium">{label}</h3>
            {required && <span className="badge badge-error text-xs">Required</span>}
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">{description}</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative flex-1 max-w-md">
            <input
              type={show ? "text" : "password"}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder={required ? "Enter key..." : "Optional"}
              className="input pr-10"
            />
            <button onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
              {show ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
          <button onClick={handleSave} disabled={!value || saved} className="btn-secondary">
            {saved ? <CheckCircle className="w-4 h-4" /> : <Save className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
}

function KeyGuide({ title, url, steps }: any) {
  return (
    <div className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-between mb-3">
        <h4 className="font-medium">{title}</h4>
        <a href={url} target="_blank" rel="noopener noreferrer" className="text-sm text-indigo-600 hover:text-indigo-500">
          Open Console →
        </a>
      </div>
      <ol className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
        {steps.map((step: string, i: number) => (
          <li key={i} className="flex items-center gap-2">
            <span className="badge badge-info text-xs">{i + 1}</span>
            {step}
          </li>
        ))}
      </ol>
    </div>
  );
}

function PocketsflowTab() {
  const [connected, setConnected] = useState(true);
  const [connecting, setConnecting] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Pocketsflow MCP</h2>
        <span className={`badge ${connected ? "badge-success" : "badge-error"}`}>
          {connected ? "Connected" : "Not Connected"}
        </span>
      </div>

      <div className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700">
        <h3 className="font-medium mb-2">MCP Server</h3>
        <div className="flex items-center gap-3 mb-4">
          <code className="bg-gray-100 dark:bg-gray-800 px-3 py-1.5 rounded font-mono text-sm flex-1">https://www.pocketsflow.com/mcp</code>
          <button className="btn-secondary text-sm">Copy</button>
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          Connect this URL in your AI agent (Claude, Cursor, Codex, Gemini, etc.) to enable Pocketsflow tools.
        </p>

        {connected ? (
          <div className="space-y-3">
            <h4 className="font-medium">Connected Apps</h4>
            <div className="space-y-2">
              {["Claude", "Cursor", "Codex", "Gemini CLI"].map((app) => (
                <div key={app} className="flex items-center justify-between p-3 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                  <span className="font-medium">{app}</span>
                  <span className="badge badge-success">Active</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <button onClick={handleConnect} disabled={connecting} className="btn-primary">
            {connecting ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Zap className="w-4 h-4 mr-2" />}
            {connecting ? "Connecting..." : "Connect Pocketsflow"}
          </button>
        )}
      </div>

      <div className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700">
        <h3 className="font-medium mb-2">Capabilities (305 tools)</h3>
        <div className="grid gap-2 md:grid-cols-3">
          {["Products", "Checkout", "Discounts", "Subscriptions", "Customers", "Analytics", "Email", "Webhooks", "Payouts"].map((cap) => (
            <span key={cap} className="badge badge-info">{cap}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function AppearanceTab() {
  const [theme, setTheme] = useState<"light" | "dark" | "system">("system");

  return (
    <div className="space-y-6">
      <h2 className="text-lg font-semibold">Appearance</h2>

      <div className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700">
        <h3 className="font-medium mb-4">Theme</h3>
        <div className="grid grid-cols-3 gap-3">
          {["light", "dark", "system"].map((t) => (
            <button
              key={t}
              onClick={() => setTheme(t)}
              className={`p-4 rounded-lg border-2 transition-all ${theme === t ? "border-indigo-500 bg-indigo-50 dark:bg-indigo-900/30" : "border-gray-200 dark:border-gray-700 hover:border-gray-300"}`}
            >
              <div className="font-medium capitalize">{t}</div>
              <div className="text-sm text-gray-500 mt-1">
                {t === "light" && "Always light mode"}
                {t === "dark" && "Always dark mode"}
                {t === "system" && "Match system preference"}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function NotificationsTab() {
  return (
    <div className="space-y-6">
      <h2 className="text-lg font-semibold">Notifications</h2>
      <p className="text-gray-500 dark:text-gray-400">
        Notification preferences coming soon. Currently all pipeline events are logged in the dashboard.
      </p>
    </div>
  );
}

function DangerZoneTab() {
  return (
    <div className="space-y-6">
      <h2 className="text-lg font-semibold text-red-600 dark:text-red-400">Danger Zone</h2>
      <p className="text-gray-500 dark:text-gray-400">
        These actions are irreversible. Please be careful.
      </p>

      <div className="space-y-4">
        <ActionCard
          title="Clear All Project Data"
          description="Delete all research, inspiration, create, and pocketsflow data from the dashboard."
          buttonText="Clear Data"
          variant="destructive"
        />
        <ActionCard
          title="Reset Dashboard"
          description="Reset all settings, API keys, and preferences to defaults."
          buttonText="Reset"
          variant="destructive"
        />
        <ActionCard
          title="Disconnect Pocketsflow"
          description="Revoke MCP access. You'll need to reconnect in your AI agent."
          buttonText="Disconnect"
          variant="warning"
        />
      </div>
    </div>
  );
}

function ActionCard({ title, description, buttonText, variant }: any) {
  const colors = {
    destructive: "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 text-red-700 dark:text-red-300",
    warning: "bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-300",
  };

  return (
    <div className={`p-4 rounded-lg border ${colors[variant]}`}>
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-medium">{title}</h3>
          <p className="text-sm opacity-80 mt-1">{description}</p>
        </div>
        <button className={`btn-secondary ${variant === "destructive" ? "bg-red-100 text-red-700 hover:bg-red-200" : "bg-amber-100 text-amber-700 hover:bg-amber-200"}`}>
          {buttonText}
        </button>
      </div>
    </div>
  );
}