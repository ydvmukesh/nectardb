import type { ContentLink } from "@/types/content/home";

type LinkColumn = {
  id: string;
  title: string;
  links: ContentLink[];
};

type FooterLinksProps = {
  columns: LinkColumn[];
};

export function FooterLinks({ columns }: FooterLinksProps) {
  return (
    <div className="px-4 py-8 md:px-5 md:py-10 lg:px-8">
      <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-12 lg:gap-y-12">
        {columns.slice(0, 4).map((column) => (
          <FooterLinkColumn key={column.id} column={column} />
        ))}
      </div>
      <div className="mt-10 grid gap-x-6 gap-y-10 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-12 lg:gap-y-12">
        {columns.slice(4).map((column) => (
          <FooterLinkColumn key={column.id} column={column} />
        ))}
      </div>
    </div>
  );
}

export function FooterQuickLinks({ column }: { column: LinkColumn }) {
  return (
    <div className="px-4 py-6 md:px-5 md:py-5 lg:p-8">
      <FooterLinkColumn column={column} />
    </div>
  );
}

function FooterLinkColumn({ column }: { column: LinkColumn }) {
  return (
    <div>
      <h4 className="mb-5 text-lg font-semibold leading-snug text-footer-foreground md:mb-6 md:text-title-6">
        {column.title}
      </h4>
      <ul className="list-none">
        {column.links.map((link) => (
          <li key={link.id} className="mb-3 last:mb-0">
            <a
              href={link.href}
              className="inline-flex min-h-11 w-full items-center py-1 text-[15px] leading-7 text-footer-foreground hover:text-white/90 md:min-h-0 md:inline-block md:w-auto md:py-0 md:leading-8"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}