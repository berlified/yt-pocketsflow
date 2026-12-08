import { Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout";
import { DashboardPage } from "./pages/DashboardPage";
import { ResearchPage } from "./pages/ResearchPage";
import { InspirationPage } from "./pages/InspirationPage";
import { CreatePage } from "./pages/CreatePage";
import { PocketsflowPage } from "./pages/PocketsflowPage";
import { SettingsPage } from "./pages/SettingsPage";

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/research" element={<ResearchPage />} />
        <Route path="/inspiration" element={<InspirationPage />} />
        <Route path="/create" element={<CreatePage />} />
        <Route path="/pocketsflow" element={<PocketsflowPage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Routes>
    </Layout>
  );
}

export default App;