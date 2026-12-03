import type { CSSProperties } from "react";

type Props = {
  name: string;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
  hero?: boolean;
  width?: number;
  height?: number;
  style?: CSSProperties;
};

export function ResponsiveImage({
  name,
  alt,
  sizes,
  className,
  priority = false,
  hero = false,
  width = 1000,
  height = 750,
  style,
}: Props) {
  const sources = `/images/${name}-1000.webp 1x, /images/${name}-1600.webp 2x`;
  const image = (
    <img
      src={`/images/${name}-${hero ? 1600 : 1000}.webp`}
      srcSet={hero ? undefined : sources}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding={priority ? "sync" : "async"}
      className={className}
      style={style}
    />
  );

  if (hero) {
    return (
      <picture>
        <source media="(max-width: 960px)" srcSet={`/images/${name}-960.webp 1x, /images/${name}-1600.webp 2x`} />
        {image}
      </picture>
    );
  }

  return image;
}
