import { IMG } from "@/lib/images";
import { BlogExplorer } from "@/components/Explorers";
import { PageHero } from "@/components/PageHero";
import { POST_CATEGORIES, POSTS } from "@/lib/blog";
import { meta } from "@/lib/meta";

export const metadata = meta(
  "Health Articles and Medical Information",
  "Read educational articles about diabetes, heart health, kidney conditions, neurological health, women's health and other medical topics.",
  "/blog"
);

export default function Blog() {
  return (
    <>
      <PageHero
        image={IMG.care}
        eyebrow="Health education"
        title="Health Education and Medical Information"
        intro="Accessible articles on symptoms, risk factors, investigations and treatment discussions. They cannot assess your individual history or replace a consultation."
        crumbs={[{ name: "Health Articles" }]}
      />
      <section className="container-x py-16">
        <BlogExplorer posts={POSTS} categories={POST_CATEGORIES} />
      </section>
    </>
  );
}
