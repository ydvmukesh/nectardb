import { Container } from "@/components/ui/Container";
import { ArrowPillCta } from "@/components/ui/ArrowPillCta";
import type { HomeBlogPosts } from "@/types/content/home";
import { BlogPostsSlider } from "./BlogPostsSlider";

type BlogPostsSectionProps = {
  content: HomeBlogPosts;
};

/** Reference: `<!--blog-->` — `.blog.bg-light` intro + `.swiper-blogs-list` */
export function BlogPostsSection({ content }: BlogPostsSectionProps) {
  if (!content.heading && content.items.length === 0) {
    return null;
  }

  return (
    <section
      className="blog w-full min-w-0 overflow-x-clip bg-surface-muted p-b-80"
      aria-labelledby="blog-posts-heading"
    >
      <Container className="min-w-0">
        <div className="grid grid-cols-12 justify-center gap-0">
          <div className="col-span-12 self-center border-border sm:col-span-9 md:col-span-9 xl:col-span-4 xl:border-e 2xl:col-span-3">
            <div className="p-tb-80 pe-0 xl:pe-5">
              <h2
                id="blog-posts-heading"
                className="text-title-4 mb-0 font-semibold"
              >
                {content.heading}
              </h2>
              <span className="bottom-line-big my-3" aria-hidden />
              <p className="text-desc mb-4 pb-2">{content.body}</p>
              {content.cta ? (
                <ArrowPillCta
                  label={content.cta.label}
                  href={content.cta.href}
                  arrowSrc={content.ctaArrowSrc}
                  variant="dark"
                />
              ) : null}
            </div>
          </div>
          <div className="col-span-12 sm:col-span-9 md:col-span-12 xl:col-span-8 2xl:col-span-9">
            <BlogPostsSlider items={content.items} />
          </div>
        </div>
      </Container>
    </section>
  );
}