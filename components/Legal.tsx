import type { ReactNode } from "react";
import { PageHero } from "./PageHero";

export function Legal({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <PageHero title={title} crumbs={[{ name: title }]} />
      <section className="container-x py-16">
        <div className="prose-med mx-auto max-w-3xl text-lg">{children}</div>
      </section>
    </>
  );
}
