type ScreenshotFigureProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
};

export function ScreenshotFigure({ src, alt, width, height, caption }: ScreenshotFigureProps) {
  return (
    <figure>
      <img src={src} alt={alt} width={width} height={height} loading="lazy" />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
