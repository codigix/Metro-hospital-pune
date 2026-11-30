import type { ReactNode } from "react";
import { PageHero } from "./PageHero";

export function Legal({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <>
      <PageHero title={title} intro={intro} crumbs={[{ name: title }]} />
      <section className="container-x py-16">
        <div className="prose-med mx-auto max-w-3xl">{children}</div>
      </section>
    </>
  );
}
