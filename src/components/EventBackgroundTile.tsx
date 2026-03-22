import Image, { StaticImageData } from "next/image";

type EventBackgroundTileProps = {
  label: string;
  title: string;
  description: string;
  image: string | StaticImageData;
  alt: string;
  hoverOriginClass?: string;
};

export default function EventBackgroundTile({
  label,
  title,
  description,
  image,
  alt,
  hoverOriginClass = "origin-center",
}: EventBackgroundTileProps) {
  return (
    <div
      className={`group relative min-h-[260px] cursor-pointer overflow-hidden rounded-[2rem] transition-all duration-500 hover:z-10 hover:scale-[1.08] hover:shadow-2xl ${hoverOriginClass}`}
    >
      <Image
        src={image}
        alt={alt}
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-[1.15]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#4F0118]/80 via-[#4F0118]/40 to-transparent transition-all duration-500 group-hover:from-[#4F0118]/90 group-hover:via-[#4F0118]/52"></div>
      <div className="absolute inset-x-0 bottom-0 p-6 text-white transition-all duration-500 group-hover:pb-14">
        <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-white/70">
          {label}
        </p>
        <h3 className="mt-2 text-2xl font-black sm:text-3xl">{title}</h3>
        <p className="max-h-0 overflow-hidden pt-0 text-sm leading-relaxed text-white/85 opacity-0 transition-all duration-500 group-hover:max-h-28 group-hover:pt-4 group-hover:opacity-100">
          {description}
        </p>
      </div>
    </div>
  );
}
