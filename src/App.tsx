import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Modules from "./pages/Modules";
import Grievance from "./pages/Grievance";
import Impact from "./pages/Impact";
import Tech from "./pages/Tech";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Layout><Home /></Layout>} />
          <Route path="/about" element={<Layout><About /></Layout>} />
          <Route path="/modules" element={<Layout><Modules /></Layout>} />
          <Route path="/grievance" element={<Layout><Grievance /></Layout>} />
          <Route path="/impact" element={<Layout><Impact /></Layout>} />
          <Route path="/tech" element={<Layout><Tech /></Layout>} />
          <Route path="/contact" element={<Layout><Contact /></Layout>} />
          <Route path="/demo" element={<Layout><Home /></Layout>} />
          {/* Module detail pages can be added later */}
          <Route path="/modules/*" element={<Layout><Modules /></Layout>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
