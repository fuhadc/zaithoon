import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { t as tl } from "@/lib/content";
import { doctorPath } from "@/lib/content/doctor-links";
import type { Doctor } from "@/types";

/** Small "Your dentist" box for service pages: treating doctor, role, photo and profile link. */
export function DentistCard({
  doctor,
  locale,
  labels,
}: {
  doctor: Doctor;
  locale: string;
  labels: { yourDentist: string; viewProfile: string };
}) {
  const name = tl(doctor.name, locale);
  return (
    <aside className="mt-10 flex items-center gap-4 rounded-2xl border border-border p-4">
      {doctor.image && (
        <div className="relative size-16 shrink-0 overflow-hidden rounded-full">
          <Image src={doctor.image} alt={name} fill className="object-cover" sizes="64px" />
        </div>
      )}
      <div className="min-w-0">
        <p className="text-[11px] tracking-[0.18em] text-muted uppercase">{labels.yourDentist}</p>
        <p className="mt-1 font-display text-lg text-foreground">{name}</p>
        <p className="text-sm text-muted">{tl(doctor.title, locale)}</p>
        <Link
          href={doctorPath(doctor)}
          className="mt-1 inline-block text-sm text-foreground underline decoration-gold underline-offset-4 hover:text-gold"
        >
          {labels.viewProfile}
        </Link>
      </div>
    </aside>
  );
}
