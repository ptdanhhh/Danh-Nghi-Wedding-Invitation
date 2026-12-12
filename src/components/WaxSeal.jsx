export default function WaxSeal({ className = "" }) {
  return (
    <img
      src="/waxseal.webp"
      alt=""
      width={512}
      height={512}
      decoding="async"
      fetchpriority="high"
      className={className}
    />
  );
}
