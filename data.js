/* ============================================================
   Kishore N — site content
   EDIT THIS FILE to update the website. No server needed.
   Keep the quotes and commas as shown. Each {...} block is one item.
   ============================================================ */

const SITE_DATA = {

  // ---- FILMOGRAPHY (poster cards) ----
  films: [
    { title: "MAAYON", genre: "Mythology", year: "2022", poster: "assets/maayon.jpg" },
  ],

  // ---- SHOWREEL / TRAILERS ----
  // youtube_id = the part after v= in a YouTube link.
  // The FIRST item loads in the big player by default.
  trailers: [
    { title: "Maayon - Official Trailer", duration: "02:30", youtube_id: "yb-ZPxUV0t4" },
  ],

  // ---- WHAT I DO (service cards) ----
  services: [
    { icon: "🎬", title: "Film Direction", desc: "Feature films from script to screen" },
    { icon: "📺", title: "Web Series Direction", desc: "Long-form storytelling for OTT" },
    { icon: "💡", title: "Creative Development", desc: "Shaping ideas into cinema" },
    { icon: "📝", title: "Script Consultation", desc: "Story structure & screenplay" },
    { icon: "✍", title: "Story Development", desc: "From concept to narrative" },
    { icon: "🎞", title: "AI Visual Content", desc: "AI-assisted visual storytelling" },
  ],

  // ---- AWARDS ----
  // Shown as laurel-wreath badges in a 2-column grid.
  // title = top line (bold), sub = second line, detail = third line, year = fourth.
  awards: [
    { title: "BEST DIRECTOR", sub: "Award", detail: "Golden Cinema Awards", year: "2023" },
    { title: "OFFICIAL SELECTION", sub: "International Film", detail: "Festival", year: "2023" },
    { title: "BEST SCREENPLAY", sub: "Film Festival", detail: "Awards", year: "2023" },
    { title: "AUDIENCE CHOICE", sub: "Award", detail: "Viewers' Choice", year: "2023" },
  ],

  // ---- MEDIA SECTIONS (Ilaiyaraaja / Celebrities / Launch / Trailer) ----
  // section = the heading the card sits under. link "#" = not clickable.
  // A YouTube link shows a play badge.
  media: [
    { section: "Interaction with Ilaiyaraaja", title: "With Maestro Ilaiyaraaja", thumb: "assets/bts-7.jpg", link: "#" },
    { section: "Celebrities About Director", title: "With Director K. S. Ravikumar", thumb: "assets/bts-8.jpg", link: "#" },
    { section: "Celebrities About Director", title: "With Actor Radha Ravi", thumb: "assets/bts-2.jpg", link: "#" },
    { section: "Celebrities About Director", title: "With the Maayon Team", thumb: "assets/bts-5.jpg", link: "#" },
    { section: "Launch Events", title: "Maayon Audio Launch", thumb: "assets/bts-3.jpg", link: "#" },
    { section: "Launch Events", title: "Press Meet", thumb: "assets/bts-6.jpg", link: "#" },
    { section: "Behind the Scenes", title: "On the Sets", thumb: "assets/bts-1.jpg", link: "#" },
    { section: "Behind the Scenes", title: "With the Cast", thumb: "assets/bts-4.jpg", link: "#" },
  ],

};
