import Image from "next/image";

interface PropertyImageProps {
  src: string;
  alt: string;
}

export function PropertyImage({ src, alt }: PropertyImageProps) {
  return (
    <div className="relative aspect-[3/2] w-full">
      <Image
        src={src}
        alt={alt}
        fill
        priority
        unoptimized
        className="object-cover"
        sizes="(max-width: 640px) 100vw, 384px"
      />
    </div>
  );
}
