import Image from "next/image";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  showMotto = false,
}: {
  className?: string;
  showMotto?: boolean;
}) {
  return (
    <span className={cn("inline-flex flex-col", className)}>
      <Image
        src="/images/logo-wordmark.png"
        alt="studiø37"
        width={676}
        height={85}
        priority
        className="h-5 w-auto object-contain"
      />
      {showMotto && (
        <Image
          src="/images/logo-motto.png"
          alt="Motto: movement"
          width={559}
          height={39}
          className="mt-2 h-2.5 w-auto object-contain opacity-80"
        />
      )}
    </span>
  );
}
