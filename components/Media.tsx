export default function Media({ src, alt = "", controls = false, className }:
  { src?: string; alt?: string; controls?: boolean; className?: string }) {
  if (!src) return <div className={`empty ${className || ""}`} />;
  if (/\.(mp4|webm)(\?|$)/i.test(src))
    return <video className={className} src={src} controls={controls} autoPlay muted loop playsInline />;
  return <img className={className} src={src} alt={alt} />;
}
