import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x grid min-h-[60vh] place-items-center py-24 text-center">
      <div>
        <p className="eyebrow justify-center">Error 404</p>
        <h1 className="mt-3 text-5xl">Page not found</h1>
        <p className="mx-auto mt-4 max-w-md text-lg">The page you are looking for may have moved. Try our departments or contact the hospital.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-blue">Go to home</Link>
          <Link href="/services" className="btn btn-ghost">Departments</Link>
        </div>
      </div>
    </section>
  );
}
