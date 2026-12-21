/**
 * Full-bleed background for the home hero.
 *
 * To use real footage, put the file in /public (e.g. /public/hero.mp4,
 * plus a still frame as /public/hero-poster.jpg) and set the two paths
 * below. Until then a moving stage-light placeholder fills the frame.
 */
const VIDEO_SRC: string | null = "/hero.mp4";
const POSTER_SRC: string | undefined = "/hero-poster.jpg";

export function HeroVideo() {
  return (
    <div aria-hidden="true" className="hero-stage">
      {VIDEO_SRC ? (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src={VIDEO_SRC}
          poster={POSTER_SRC}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          tabIndex={-1}
        />
      ) : (
        <>
          <div className="hero-stage__light" />
          <div className="hero-stage__grain" />
          <p className="absolute bottom-5 left-5 text-xs text-white/40 sm:left-6">
            Background video placeholder
          </p>
        </>
      )}
      {/* Dims the footage so the white title stays the focus. */}
      <div className="absolute inset-0 bg-[#0c0a12]/45" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(12,10,18,0.15),rgba(12,10,18,0.55))]" />
    </div>
  );
}
