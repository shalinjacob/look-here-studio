import type { Metadata } from "next";
import CTA from "@/components/CTA";
import SearchBox from "@/components/SearchBox";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="section wrap">
      <div className="notfound__inner">
        <span className="notfound__code">404</span>
        <p className="notfound__line">We can&apos;t find that one.</p>
        <p className="notfound__sub">
          Either we haven&apos;t made it yet, or the link took a wrong turn.
        </p>
        <div style={{ margin: "24px auto", maxWidth: 420 }}><SearchBox large /></div>
        <CTA href="/" variant="stamp">BACK TO THE STUDIO</CTA>
      </div>
    </section>
  );
}
