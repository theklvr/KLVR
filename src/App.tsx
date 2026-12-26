import { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import BlogIndex from "./pages/BlogIndex";
import BlogPost from "./pages/BlogPost";
import { AgencyPage, CareersPage, ContactPage, IndustriesPage, IndustryPage, ServicePage, ServicesPage } from "./pages/Structure";
import { ProjectDetail } from "./pages/ProjectDetail";
import { ProjectsPage } from "./pages/ProjectsPage";
import NotFound from "./pages/NotFound";

/* Old addresses that people or Google may still have. Also set in vercel.json. */
const MOVED: [string, string][] = [
  ["/solutions/technology", "/services/software"],
  ["/solutions/creative", "/services/branding"],
  ["/solutions/strategy-growth", "/services/marketing"],
  ["/solutions/web3", "/industries/web3-and-startups"],
  ["/solutions/drone-experiences", "/industries/events-and-drone-shows"],
  ["/partnerships", "/agency"],
];

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

export function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/:slug" element={<ServicePage />} />
        <Route path="/industries" element={<IndustriesPage />} />
        <Route path="/industries/:slug" element={<IndustryPage />} />
        <Route path="/agency" element={<AgencyPage />} />
        <Route path="/careers" element={<CareersPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/products" element={<ProjectsPage />} />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
        <Route path="/blog" element={<BlogIndex />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        {MOVED.map(([from, to]) => <Route key={from} path={from} element={<Navigate to={to} replace />} />)}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
