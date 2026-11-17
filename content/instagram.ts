// Homepage "On Instagram" section — self-hosted covers + reels.
// Nothing is fetched from Instagram; every file lives in public/.
//
// To add a reel:
//   1. Save its cover as a 720×1280 WebP in public/images/instagram/
//   2. Save the video as a 540×960 MP4 (H.264, ≲5 MB) in
//      public/videos/instagram/
//   3. Add an entry below, newest first, and drop the oldest —
//      the section renders the first 8 items.
// A photo post uses "post" + video: null; its card links straight to
// Instagram with no in-page player.
export interface InstagramItem {
  id: string;
  type: "reel" | "post";
  /** 720×1280 WebP under /images/instagram/. */
  image: string;
  /** 540×960 MP4 under /videos/instagram/; null for photo posts. */
  video: string | null;
  /** Canonical Instagram URL for the post. */
  href: string;
  title: string;
  alt: string;
}

export const instagramItems: InstagramItem[] = [
  {
    id: "reel-01",
    type: "reel",
    image: "/images/instagram/reel-01.webp",
    video: "/videos/instagram/reel-01.mp4",
    href: "https://www.instagram.com/reel/Deq0DoLOZyO/",
    title: "Childhood myopia, explained by Dr. Meeta",
    alt: "Dr. Meeta Mungale seated in her consulting room, about to explain childhood myopia",
  },
  {
    id: "reel-02",
    type: "reel",
    image: "/images/instagram/reel-02.webp",
    video: "/videos/instagram/reel-02.mp4",
    href: "https://www.instagram.com/reel/DbOBvIYIcNj/",
    title: "From darkness to light: a corneal transplant",
    alt: "Close-up of an eye before and after corneal transplant, cloudy cornea above and clear graft below",
  },
  {
    id: "reel-03",
    type: "reel",
    image: "/images/instagram/reel-03.webp",
    video: "/videos/instagram/reel-03.mp4",
    href: "https://www.instagram.com/reel/Dd3mWWxheas/",
    title: "What your retina says about your heart",
    alt: "A patient having a retinal photograph taken on the fundus camera, World Heart Day",
  },
  {
    id: "reel-04",
    type: "post",
    image: "/images/instagram/reel-04.webp",
    video: null,
    href: "https://www.instagram.com/p/Dch24qziEtL/",
    title: "Our first corneal transplant patient, 15 years on",
    alt: "Dr. Meeta Mungale seated beside her first corneal transplant patient in the clinic",
  },
  {
    id: "reel-05",
    type: "reel",
    image: "/images/instagram/reel-05.webp",
    video: "/videos/instagram/reel-05.mp4",
    href: "https://www.instagram.com/reel/DaP59lvhARs/",
    title: "Doctors' Day: inside the operating theatre",
    alt: "Dr. Sachin Mungale operating with a surgical microscope",
  },
  {
    id: "reel-06",
    type: "reel",
    image: "/images/instagram/reel-06.webp",
    video: "/videos/instagram/reel-06.mp4",
    href: "https://www.instagram.com/reel/DeuCmR4hlPz/",
    title: "15 years at our Kothi hospital",
    alt: "Dr. Meeta and Dr. Sachin Mungale standing in front of the Mungale Eye Hospital sign at the Dussehra celebration",
  },
  {
    id: "reel-07",
    type: "reel",
    image: "/images/instagram/reel-07.webp",
    video: "/videos/instagram/reel-07.mp4",
    href: "https://www.instagram.com/reel/Dc3rjurTM3J/",
    title: "Teaching cornea at Medical College Baroda",
    alt: "Token of appreciation from the Ophthalmology Department, Medical College Baroda, to Dr. Meeta Mungale for eye donation fortnight",
  },
  {
    id: "reel-08",
    type: "reel",
    image: "/images/instagram/reel-08.webp",
    video: "/videos/instagram/reel-08.mp4",
    href: "https://www.instagram.com/reel/DcD_D7OuFwV/",
    title: "Independence Day with our team",
    alt: "The Mungale Eye Hospital team celebrating Independence Day in the clinic",
  },
];
