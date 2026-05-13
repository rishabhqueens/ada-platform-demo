import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Home from './pages/Home'
import Analytics from './pages/Analytics'
import Convos from './pages/Convos'
import Testing from './pages/Testing'
import CustomerAutomations from './pages/CustomerAutomations'
import ConfigLayout from './pages/config/ConfigLayout'
import Knowledge from './pages/config/Knowledge'
import Playbooks from './pages/config/Playbooks'
import CreateTest from './pages/config/CreateTest'
import TestDetail from './pages/config/TestDetail'
import Actions from './pages/config/Actions'
import Chat from './pages/config/Chat'
import BrandIntelligence from './pages/config/BrandIntelligence'
import Placeholder from './pages/config/Placeholder'

function MainLayout() {
  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      <Sidebar />
      <div className="flex-1 overflow-hidden flex flex-col">
        <Outlet />
      </div>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/convos" element={<Convos />} />
          <Route path="/testing" element={<Testing />} />
          <Route path="/customer-automations" element={<CustomerAutomations />} />
          <Route path="/config" element={<ConfigLayout />}>
            <Route index element={<Navigate to="knowledge" replace />} />
            <Route path="knowledge" element={<Knowledge />} />
            <Route path="playbooks" element={<Playbooks />} />
            <Route path="playbooks/create-test" element={<CreateTest />} />
            <Route path="playbooks/test/:id" element={<TestDetail />} />
            <Route path="actions" element={<Actions />} />
            <Route path="greeting" element={<Placeholder title="Greeting" description="Configure your AI agent's greeting messages and opening flows." />} />
            <Route path="processes" element={<Placeholder title="Processes" description="Define structured processes your AI agent follows for complex requests." />} />
            <Route path="handoffs" element={<Placeholder title="Handoffs" description="Configure when and how conversations are escalated to human agents." />} />
            <Route path="csat" element={<Placeholder title="CSAT" description="Set up customer satisfaction surveys and scoring rules." />} />
            <Route path="coaching" element={<Placeholder title="Coaching" description="Review and improve AI agent responses through coaching workflows." />} />
            <Route path="settings" element={<Placeholder title="Settings" description="General AI agent settings, model configuration, and preferences." />} />
            <Route path="brand-intelligence" element={<BrandIntelligence />} />
            <Route path="chat" element={<Chat />} />
            <Route path="email" element={<Placeholder title="Email" description="Configure email channel settings, templates, and routing rules." />} />
            <Route path="social" element={<Placeholder title="Social" description="Connect and manage social media channels for your AI agent." />} />
            <Route path="voice" element={<Placeholder title="Voice" description="Configure voice channel integrations and call routing." />} />
            <Route path="api-keys" element={<Placeholder title="API Keys" description="Manage API keys for integrating Ada with your systems." />} />
            <Route path="apps" element={<Placeholder title="Apps" description="Connect third-party applications and integrations." />} />
            <Route path="webhooks" element={<Placeholder title="Webhooks" description="Configure webhook endpoints for real-time event notifications." />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
