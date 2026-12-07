import { useState } from "react";

export default function CatalogImage({ src, ...props }) {
  return <LoadableImage key={src} src={src} {...props} />;
}

function LoadableImage({ src, className = "", alt = "", ...props }) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <span
        className={`${className} sz-image-fallback`.trim()}
        role={alt ? "img" : undefined}
        aria-label={alt ? `${alt} image unavailable` : undefined}
      >
        Image unavailable
      </span>
    );
  }

  return (
    <img
      src={src}
      className={className}
      alt={alt}
      onError={() => setFailed(true)}
      {...props}
    />
  );
}
