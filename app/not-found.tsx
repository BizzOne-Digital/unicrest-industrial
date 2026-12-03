import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="section-y bg-mint">
      <div className="container-x text-center">
        <p className="font-display text-7xl font-extrabold text-brand">404</p>
        <h1 className="h-section mt-4">Page Not Found</h1>
        <p className="mx-auto mt-4 max-w-md text-muted">The page you are looking for does not exist or has been moved.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button href="/" arrow>Back to Home</Button>
          <Button href="/services" variant="outline">View Products</Button>
        </div>
      </div>
    </section>
  );
}
