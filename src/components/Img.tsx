import { useEffect, useMemo, useState, type ImgHTMLAttributes } from 'react';
import { imageSources } from '../lib/images';

interface ImgProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  /** Logical image path or name, e.g. "/images/portrait.jpg" or "portrait". */
  src: string;
}

/**
 * Image that walks through every available version of an asset: the optimized
 * .jpg, the original .png and finally the vector .svg twin. This keeps images
 * visible in any copy of the project, including text-only downloads that do
 * not carry binary files.
 */
export default function Img({ src, ...rest }: ImgProps) {
  const sources = useMemo(() => imageSources(src), [src]);
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    setIdx(0);
  }, [src]);

  const current = sources[Math.min(idx, sources.length - 1)];

  return (
    <img
      {...rest}
      src={current}
      onError={() => setIdx((i) => (i < sources.length - 1 ? i + 1 : i))}
    />
  );
}
