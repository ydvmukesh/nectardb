import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import type { HomeContactBar } from "@/types/content/home";

type ContactBarProps = {
  data: HomeContactBar;
  hidden: boolean;
  lightText: boolean;
};

export function ContactBar({ data, hidden, lightText }: ContactBarProps) {
  if (hidden) {
    return null;
  }

  const linkClass = lightText
    ? "text-white hover:text-white/90"
    : "text-ink hover:text-brand";

  return (
    <div className="border-b border-border/10 py-2">
      <Container className="flex flex-wrap items-center justify-between gap-3">
        <ul className="flex flex-wrap gap-x-4 gap-y-2 text-xs xl:text-sm">
          {data.phones.map((phone) => (
            <li key={phone.id} className="flex items-center gap-2">
              <Image
                src={phone.flagSrc}
                alt={phone.flagAlt}
                width={18}
                height={18}
              />
              <a href={`tel:${phone.tel}`} className={linkClass}>
                {phone.number ?? phone.label}
              </a>
            </li>
          ))}
        </ul>
        <ul className="flex flex-wrap justify-end gap-2">
          {data.actions.map((action) => (
            <li key={action.id}>
              <Button href={action.href} variant="primary" size="xs">
                {action.label}
              </Button>
            </li>
          ))}
        </ul>
      </Container>
    </div>
  );
}