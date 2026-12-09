/*
 * Episodes shown on the home page and /watch.
 *
 * premiere: when the post goes live (UK time). Until then the card says
 *   "Premieres Mon 14 Dec" and links to the TikTok profile.
 * links: paste each post's own address once it is live. The first one filled
 *   in (TikTok, then Instagram, then YouTube) becomes the main "Watch" button.
 */
window.CL_EPISODES = [
  {
    series: "THE DEPOSIT",
    season: 1,
    tagline: "A heist film to get £1,200 back off a landlord nobody has ever seen.",
    parts: [
      {
        part: 1,
        title: "THE JOB",
        logline: "Our landlord hasn't returned a deposit in 11 years. His texts know things he shouldn't.",
        poster: "/assets/site/ep1.webp",
        premiere: "2026-12-14T19:00:00Z",
        links: { tiktok: "", instagram: "", youtube: "" }
      },
      {
        part: 2,
        title: "THAT NIGHT",
        logline: "Three weeks ago. Lila's birthday. Budget: £11. Three crimes, one witness.",
        poster: "/assets/site/ep2.webp",
        premiere: "2026-12-15T19:00:00Z",
        links: { tiktok: "", instagram: "", youtube: "" }
      },
      {
        part: 3,
        title: "THE KIT",
        logline: "The wall. The hob. The carpet. Three days, and the crew gears up.",
        poster: "/assets/site/ep3.webp",
        premiere: "2026-12-16T19:00:00Z",
        links: { tiktok: "", instagram: "", youtube: "" }
      },
      {
        part: 4,
        title: "THE INSPECTION",
        logline: "Nobody's ever seen our landlord. He's coming at 9am.",
        poster: "/assets/site/ep4.webp",
        premiere: "2026-12-17T19:00:00Z",
        links: { tiktok: "", instagram: "", youtube: "" }
      }
    ]
  }
];
