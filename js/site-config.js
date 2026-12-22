/**
 * KiKollektive Site Configuration
 * --------------------------------------------------------------------------
 * Single source of truth for navigation, featured releases/events,
 * media gallery, social links, and brand metadata.
 * Updating this file automatically updates every page on the website.
 */

window.SITE_CONFIG = {
  brand: {
    name: "KiKollektive",
    tagline: "Blending the warmth of classic jazz with the undeniable pulse of modern R&B.",
    location: "Concord, CA",
    logoMark: "assets/images/logo-mark.png",
    wordmark: "assets/images/wordmark.png"
  },

  /**
   * Global Navigation
   * To add a new page in the future:
   * 1. Duplicate page-template.html (e.g., shows.html, music.html, about.html)
   * 2. Add an entry below with a matching `id`
   */
  navigation: [
    { id: "home", label: "Home", href: "index.html" },
    { id: "featured", label: "Featured", href: "index.html#featured" },
    { id: "mailing-list", label: "Mailing List", href: "index.html#mailing-list" },
    { id: "connect", label: "Connect", href: "index.html#connect" },
    { id: "gallery", label: "Gallery", href: "gallery.html" }
    // Future pages — uncomment as you build them:
    // { id: "shows", label: "Shows", href: "shows.html" },
    // { id: "music", label: "Music", href: "music.html" },
    // { id: "about", label: "About", href: "about.html" },
    // { id: "booking", label: "Booking", href: "booking.html" }
  ],

  /**
   * Featured Releases & Events
   * ------------------------------------------------------------------------
   * Any entry with `active: true` is automatically highlighted on the home page.
   * - Set `active: false` to archive an item without deleting it.
   * - Add multiple active entries to highlight a release and a show together.
   * - `date` (YYYY-MM-DD) automatically switches the badge & CTA from
   *   pre-release (`ctaLabelPre`) to live (`ctaLabelLive`) on release day.
   */
  featured: [
    {
      active: true,
      type: "New Album",
      title: "Konvergence",
      date: "2026-12-23",
      dateLabel: "December 23, 2026",
      description:
        "Our new album Konvergence arrives December 23rd. We explore R&B/soul, bossa nova, and funk through the lense of jazz.  Pre-save it now so it lands in your library the moment it drops.",
      image: "assets/images/konvergence-cover.png",
      imageAlt: "KiKollektive — Konvergence album artwork",
      ctaLabelPre: "Pre-Save Konvergence",
      ctaLabelLive: "Listen to Konvergence",
      ctaUrl: "https://distrokid.com/hyperfollow/kikollektive/konvergence-2",
      video: {
        title: "Mister Magic",
        label: "Sneak Peek",
        src: "assets/video/mr-magic-solo-intro.mp4",
        poster: "assets/video/mr-magic-solo-intro-poster.jpg",
        aspect: "9:16"
        // For future YouTube/Vimeo embeds, use `embedUrl` instead of `src`:
        // embedUrl: "https://www.youtube.com/embed/VIDEO_ID",
        // aspect: "16:9"
      }
    }
    // Example future highlight — copy and set active: true when needed:
    // {
    //   active: false,
    //   type: "Live Show",
    //   title: "Album Release Show",
    //   date: "2027-01-15",
    //   dateLabel: "January 15, 2027",
    //   description: "Catch KiKollektive live in the Bay Area.",
    //   image: "assets/images/show-poster.png",
    //   imageAlt: "KiKollektive live show poster",
    //   ctaLabelPre: "Get Tickets",
    //   ctaLabelLive: "Event Details",
    //   ctaUrl: ""
    // }
  ],

  /**
   * Media Gallery
   * ------------------------------------------------------------------------
   * Drop photos into `assets/images/gallery/` and list them below.
   * Category filter tabs appear automatically once 2 or more categories exist
   * (e.g., "At Rest", "In Action", "Live Shows").
   */
  gallery: [
    {
      src: "assets/images/gallery/IMG_4443.JPG",
      alt: "KiKollektive — Group Photo",
      caption: "KiKollektive — Group Photo",
      category: "Group Photos",
      featured: true
    },
    {
      src: "assets/images/gallery/IMG_3659.jpg",
      alt: "KiKollektive — In the Studio",
      caption: "In the Studio",
      category: "In the Studio"
    },
    {
      src: "assets/images/gallery/IMG_3661.jpg",
      alt: "KiKollektive — In the Studio",
      caption: "In the Studio",
      category: "In the Studio"
    },
    {
      src: "assets/images/gallery/IMG_3774.jpg",
      alt: "KiKollektive — In the Studio",
      caption: "In the Studio",
      category: "In the Studio"
    },
    {
      src: "assets/images/gallery/IMG_4177.jpg",
      alt: "KiKollektive — In the Studio",
      caption: "In the Studio",
      category: "In the Studio"
    },
    {
      src: "assets/images/gallery/IMG_4461.jpg",
      alt: "KiKollektive — In the Studio",
      caption: "In the Studio",
      category: "In the Studio"
    },
    {
      src: "assets/images/gallery/IMG_4463.jpg",
      alt: "KiKollektive — In the Studio",
      caption: "In the Studio",
      category: "In the Studio"
    },
    {
      src: "assets/images/gallery/IMG_4468.jpg",
      alt: "KiKollektive — In the Studio",
      caption: "In the Studio",
      category: "In the Studio"
    },
    {
      src: "assets/images/gallery/IMG_4482.jpg",
      alt: "KiKollektive — In the Studio",
      caption: "In the Studio",
      category: "In the Studio"
    }
  ],

  /**
   * Social Media Links
   * Paste your Instagram and Facebook page URLs below.
   * Updates both the Connect section cards and the global footer icons.
   */
  socials: [
    {
      id: "instagram",
      name: "Instagram",
      handle: "@kikollektive",
      description: "Live clips, studio sessions & show announcements",
      url: "https://www.instagram.com/kikollektive/"
    },
    {
      id: "facebook",
      name: "Facebook",
      handle: "KiKollektive",
      description: "Event pages, photos & Bay Area gig updates",
      url: "https://www.facebook.com/kikollektive?mibextid=wwXIfr"
    }
  ]
};
