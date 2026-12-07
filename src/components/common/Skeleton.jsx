export function Skeleton({ className = "", height = 20, width = "100%", radius = 8 }) {
  return (
    <div
      className={`sz-skeleton ${className}`.trim()}
      style={{ height, width, borderRadius: radius }}
      aria-hidden="true"
    />
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="sz-product-skeleton" aria-hidden="true">
      <Skeleton height={210} radius={12} />
      <Skeleton height={14} width="45%" />
      <Skeleton height={20} width="85%" />
      <Skeleton height={22} width="38%" />
      <Skeleton height={42} radius={10} />
    </div>
  );
}
