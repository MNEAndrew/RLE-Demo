import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Person } from "@/data/people";

type ProfileCardProps = {
  person: Person;
  layout?: "featured" | "grid";
  className?: string;
};

export function ProfileCard({
  person,
  layout = "grid",
  className,
}: ProfileCardProps) {
  if (layout === "featured") {
    return (
      <article
        className={cn(
          "grid gap-0 border border-ink-950/10 lg:grid-cols-12",
          className,
        )}
      >
        <div className="relative aspect-[3/4] bg-carbon-800 lg:col-span-5 lg:aspect-auto lg:min-h-[32rem]">
          <Image
            src={person.photo}
            alt={person.fullName}
            fill
            className="object-cover object-top"
            sizes="(max-width: 1024px) 100vw, 42vw"
          />
        </div>
        <div className="flex flex-col justify-center bg-white p-8 md:p-12 lg:col-span-7">
          <p className="text-label text-rle-cyan">{person.title}</p>
          <h2 className="mt-3 text-display-md text-ink-950">
            {person.fullName}
          </h2>
          <div className="mt-6 space-y-4 text-body text-ink-600">
            {person.bio.map((paragraph) => (
              <p key={paragraph.slice(0, 48)}>{paragraph}</p>
            ))}
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      className={cn(
        "flex h-full flex-col border border-ink-950/10 bg-white",
        className,
      )}
    >
      <div className="relative aspect-[3/4] bg-carbon-800">
        <Image
          src={person.photo}
          alt={person.fullName}
          fill
          className="object-cover object-top"
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 33vw, 360px"
        />
      </div>
      <div className="flex flex-1 flex-col border-t border-ink-950/10 p-6 md:p-8">
        <p className="text-label text-rle-cyan">{person.title}</p>
        <h3 className="mt-2 text-display-sm text-ink-950">{person.fullName}</h3>
        <div className="mt-4 space-y-3 text-body-sm text-ink-600">
          {person.bio.map((paragraph) => (
            <p key={paragraph.slice(0, 48)}>{paragraph}</p>
          ))}
        </div>
      </div>
    </article>
  );
}
