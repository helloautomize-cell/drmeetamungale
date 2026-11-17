"use client";

import * as React from "react";

// ─── ReelPlayer — the homepage Instagram section's only client island.
// The card grid is server-rendered inside `children`; this wraps it with
// one delegated click listener + a single native <dialog>. No <video>
// exists until a reel card is clicked, and it is unmounted on close — so
// nothing downloads until play, and the download aborts on close.
interface Active {
  video: string;
  image: string;
  title: string;
  href: string;
}

export function ReelPlayer({ children }: { children: React.ReactNode }) {
  const dialogRef = React.useRef<HTMLDialogElement>(null);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const openerRef = React.useRef<HTMLElement | null>(null);
  const [active, setActive] = React.useState<Active | null>(null);

  const onGridClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const btn = (e.target as Element).closest?.("button[data-video]");
    if (!(btn instanceof HTMLElement)) return;
    const { video, image, title, href } = btn.dataset;
    if (!video) return;
    openerRef.current = btn;
    setActive({ video, image: image ?? "", title: title ?? "", href: href ?? "#" });
  };

  // Open once the dialog content is rendered. The card click is the user
  // gesture, so autoplay with sound is allowed; if a browser still
  // refuses, the native controls are right there.
  React.useEffect(() => {
    if (!active) return;
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    videoRef.current?.play().catch(() => {});
    return () => {
      document.body.style.overflow = "";
    };
  }, [active]);

  const onDialogClose = () => {
    // Unmounting <video> aborts the fetch; keep the pause for browsers
    // that hold the connection briefly after removal.
    videoRef.current?.pause();
    setActive(null);
    openerRef.current?.focus();
    openerRef.current = null;
  };

  // Backdrop clicks land on the top-layer <dialog> itself — any click
  // outside the card's rect closes the player.
  const onDialogClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    const card = e.currentTarget.firstElementChild;
    if (!card) return;
    const r = card.getBoundingClientRect();
    const inside =
      e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    if (!inside) e.currentTarget.close();
  };

  return (
    <div onClick={onGridClick}>
      {children}
      <dialog
        ref={dialogRef}
        onClose={onDialogClose}
        onClick={onDialogClick}
        aria-label={active ? "Video: " + active.title : "Video player"}
        className="m-auto w-[min(92vw,400px)] rounded-[20px] border-0 bg-transparent p-0 backdrop:bg-secondary/90"
      >
        {active && (
          <div className="overflow-hidden rounded-[20px] bg-ink text-white shadow-brand-lg">
            <div className="mx-auto aspect-[9/16] h-[min(76vh,660px)] max-w-full bg-black">
              <video
                ref={videoRef}
                key={active.video}
                src={active.video}
                poster={active.image}
                controls
                playsInline
                preload="none"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex items-center gap-3 px-4 py-3">
              <p className="min-w-0 flex-1 text-[13.5px] font-semibold leading-snug">
                {active.title}
              </p>
              <a
                href={active.href}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 rounded text-[12.5px] font-semibold text-white/80 underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                Watch on Instagram
              </a>
              <button
                type="button"
                aria-label="Close video"
                onClick={() => dialogRef.current?.close()}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full ring-1 ring-white/30 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="h-4 w-4"
                >
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
