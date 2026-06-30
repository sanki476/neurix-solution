import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import "@/App.css";

import Layout from "@/components/site/Layout";
import Aurora from "@/components/site/Aurora";

const Home = lazy(() => import("@/pages/Home"));
const About = lazy(() => import("@/pages/About"));
const Services = lazy(() => import("@/pages/Services"));
const Portfolio = lazy(() => import("@/pages/Portfolio"));
const CaseStudies = lazy(() => import("@/pages/CaseStudies"));
const Pricing = lazy(() => import("@/pages/Pricing"));
const Process = lazy(() => import("@/pages/Process"));
const Technologies = lazy(() => import("@/pages/Technologies"));
const Industries = lazy(() => import("@/pages/Industries"));
const Blog = lazy(() => import("@/pages/Blog"));
const Career = lazy(() => import("@/pages/Career"));
const FAQ = lazy(() => import("@/pages/FAQ"));
const Testimonials = lazy(() => import("@/pages/Testimonials"));
const Contact = lazy(() => import("@/pages/Contact"));
const Privacy = lazy(() => import("@/pages/Privacy"));
const Terms = lazy(() => import("@/pages/Terms"));
const NotFound = lazy(() => import("@/pages/NotFound"));

function PageLoader() {
  return (
    <div data-testid="page-loader" className="flex min-h-[60vh] items-center justify-center">
      <div className="loader-ring" />
    </div>
  );
}

export default function App() {
  return (
    <div className="App" data-testid="app-root">
      <Aurora />
      <BrowserRouter>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/case-studies" element={<CaseStudies />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/process" element={<Process />} />
              <Route path="/technologies" element={<Technologies />} />
              <Route path="/industries" element={<Industries />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/career" element={<Career />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/testimonials" element={<Testimonials />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
      <Toaster theme="dark" position="bottom-right" richColors closeButton />
    </div>
  );
}
