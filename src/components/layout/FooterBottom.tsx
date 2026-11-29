import type { HomeFooter } from "@/types/content/home";

type FooterBottomProps = {
  copyright: HomeFooter["copyright"];
};

export function FooterBottom({ copyright }: FooterBottomProps) {
  return (
    <div className="my-4 px-4 pb-6 text-center text-xs leading-5 text-footer-foreground sm:text-sm md:px-5 md:pb-4 md:text-[15px] md:leading-normal">
      <span>
        ©{copyright.year}{" "}
        <a
          href={copyright.brand.href}
          className="text-footer-foreground hover:text-white/90"
        >
          {copyright.brand.label}
        </a>
        {copyright.rightsSuffix}
      </span>
    </div>
  );
}