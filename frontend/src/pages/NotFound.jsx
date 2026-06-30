import { Link } from "react-router-dom";
import { ArrowRight, Home } from "lucide-react";
import MagneticButton from "@/components/site/MagneticButton";

export default function NotFound() {
  return (
    <div data-testid="page-404" className="container-x flex min-h-[70vh] items-center justify-center text-center">
      <div className="max-w-xl">
        <span className="font-display block text-[140px] font-semibold leading-none text-brand-gradient md:text-[200px]">
          404
        </span>
        <h1 className="font-display mt-2 text-3xl font-semibold text-white md:text-5xl">
          Page not found
        </h1>
        <p className="mx-auto mt-4 max-w-md text-white/65">
          The page you're looking for doesn't exist — but our work does. Let's get you back to it.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <MagneticButton as={Link} to="/" className="btn-primary">
            <Home className="h-4 w-4" /> Back to home
          </MagneticButton>
          <MagneticButton as={Link} to="/contact" className="btn-ghost">
            Contact us <ArrowRight className="h-4 w-4" />
          </MagneticButton>
        </div>
      </div>
    </div>
  );
}
