import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center">
      <div className="text-center">
        <p className="text-8xl font-bold text-primary/20">404</p>
        <h1 className="text-2xl font-bold text-dark mt-4">Page Not Found</h1>
        <p className="text-muted text-sm mt-2 mb-6">The page you&apos;re looking for doesn&apos;t exist.</p>
        <Link
          href="/"
          className="btn btn-primary h-10 px-6 text-sm"
        >
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}
