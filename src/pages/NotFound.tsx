import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-5">
      <div className="text-center">
        <h1 className="mb-4 text-8xl font-bold text-primary -rotate-6">404</h1>
        <p className="mb-4 text-xl text-muted-foreground">This link doesn’t go to a page on MuzixHub.</p>
        <Link to="/" className="inline-flex items-center rounded-full bg-primary px-5 min-h-11 text-primary-foreground font-bold">
          Return to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
