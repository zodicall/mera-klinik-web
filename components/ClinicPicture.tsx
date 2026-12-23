import React from 'react';

export type ClinicImageName =
  | 'hero-clinic'
  | 'smart-tablet'
  | 'clinic-specialist'
  | 'dr-selin-kaya'
  | 'dr-kerem-aydin'
  | 'dr-deniz-arslan';

const HAS_AVIF = new Set<ClinicImageName>(['hero-clinic', 'smart-tablet', 'clinic-specialist']);

interface ClinicPictureProps {
  name: ClinicImageName;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export function ClinicPicture({
  name,
  alt,
  width,
  height,
  priority = false,
  className = '',
  style,
}: ClinicPictureProps) {
  return (
    <picture>
      {HAS_AVIF.has(name) && <source srcSet={`/images/${name}.avif`} type="image/avif" />}
      <source srcSet={`/images/${name}.webp`} type="image/webp" />
      <img
        src={`/images/${name}.webp`}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        className={className}
        style={style}
      />
    </picture>
  );
}
