"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

type Props = {
  /** Landscape video for tablets and computers. */
  src: string;
  /** Upright video for phones. */
  uprightSrc?: string;
  poster: string;
  uprightPoster?: string;
  /** Where to keep the subject when the frame is cropped (object-position). */
  focus?: string;
};

const fill: CSSProperties = { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block" };
const PHONE = "(max-width: 700px)";

/**
 * Silent looping banner video (Lexta's own footage). Shows the poster first, then picks the upright or landscape
 * file for the screen, so a phone never downloads the large one. Visitors who ask for reduced motion keep the still poster.
 */
export default function BannerVideo({ src, uprightSrc, poster, uprightPoster, focus = "center" }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [phone, setPhone] = useState(false);
  const [still, setStill] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia(PHONE);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => { setPhone(mq.matches && !!uprightSrc); setStill(reduce.matches); };
    update();
    mq.addEventListener("change", update);
    reduce.addEventListener("change", update);
    return () => { mq.removeEventListener("change", update); reduce.removeEventListener("change", update); };
  }, [uprightSrc]);

  const file = phone ? uprightSrc! : src;
  const image = phone && uprightPoster ? uprightPoster : poster;

  useEffect(() => {
    const v = ref.current;
    if (!v || still) return;
    v.load();
    v.play().catch(() => { /* autoplay refused: the poster stays */ });
  }, [file, still]);

  if (still) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={image} alt="" style={{ ...fill, objectPosition: focus }} />;
  }
  return (
    <video
      ref={ref}
      key={file}
      src={file}
      poster={image}
      muted
      autoPlay
      loop
      playsInline
      preload="metadata"
      aria-hidden="true"
      style={{ ...fill, objectPosition: focus }}
    />
  );
}
