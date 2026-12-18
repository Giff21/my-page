import type { StaticImageData } from "next/image";

type BckgroundImageProps = {
  imagebck: { src: string | StaticImageData; alt: string };
  opacity?: number;
  h2txt?: string;
};

export default function BckgroundImage({
  imagebck,
  opacity = 0.25,
  h2txt,
}: BckgroundImageProps) {
  const backgroundImageStyle = {
    backgroundImage: `url("${imagebck.src}")`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    alignItems: "center",
    opacity: opacity,
  };

  const resolvedSrc =
    typeof imagebck.src === "string" ? imagebck.src : imagebck.src.src;

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{ opacity }}
    >
      <img
        src={resolvedSrc}
        alt={imagebck.alt}
        className="h-full w-full object-cover object-center"
      />
      {h2txt ? <h2 className="sr-only">{h2txt}</h2> : null}
    </div>
  );
}
