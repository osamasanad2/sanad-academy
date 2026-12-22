import Image from "next/image";

type BrandLogoProps = {
  compact?: boolean;
  brand: string;
};

export function BrandLogo({ compact = false, brand }: BrandLogoProps) {
  return (
    <span className="flex items-center gap-3">
      <Image
        alt=""
        aria-hidden="true"
        className="size-16 shrink-0 object-contain"
        height={64}
        src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/sanad-logo.png`}
        width={64}
      />
      {!compact && (
        <span className="hidden text-[1.05rem] font-black leading-tight text-foreground sm:inline">
          <span className="block">{brand}</span>
          <span
            className="mt-0.5 block text-[0.65rem] font-semibold tracking-[0.08em] text-muted"
            dir="ltr"
          >
            SANAD ACADEMY
          </span>
        </span>
      )}
    </span>
  );
}
