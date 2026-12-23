// STORE SETTINGS — edit this file with GitHub's pencil icon, then Commit changes.
// Keep quotes, commas and brackets intact. File names are case-sensitive.
window.TV_CONFIG = {
  // Move entire lines to reorder; remove a line to remove an item.
  // Upload videos to videos/ or photos to images/, then add a line here.
  // Video example: { type: 'video', src: 'videos/22-new-video.mp4' },
  // Photo example: { type: 'image', src: 'images/team.jpg', duration: 10 },
  // Live example:  { type: 'live', widget: 'weather', duration: 12 },
  //   Data widgets: 'weather', 'snow-socal', 'snow-west', 'surf' (refreshed every 30 min
  //   by .github/workflows/update-data.yml) and 'item' (data/item-of-day.json, built by
  //   scripts/make_item_of_day.py). Promo widgets (text is set further down in this file):
  //   'blackfriday', 'buying', 'textjoin', 'reviews'. Sports scores: 'scores' (NHL, MLB,
  //   NFL, NBA, PWHL, Premier League; fetched live in the browser). A live slide with no
  //   data is skipped. The scores slide is listed 3 times so it appears a few times per
  //   loop; each appearance cycles to the next in-season league.
  // Layout: every video is followed by one '// info' slide. Odd videos get a
  // '// info (featured)' slide alternating Black Friday and Item of the day; even videos
  // rotate policy, weather, buying, snow services, SoCal snow, reviews, bike services,
  // western snow, text-to-join and surf. Every second video also gets a '// social'
  // slide (follow-us or a post). To remove an info or
  // social slide, delete its line; to reorder, move whole lines. Avoid putting the
  // same slide on two lines in a row. Durations are seconds (images 8, live 12).
  // Use lowercase file names with hyphens, no spaces.
  // Optional startDate / endDate (YYYY-MM-DD, inclusive, America/Los_Angeles)
  // hide a slide outside that range. Put several dated lines in the same
  // featured slot; only the one that matches today will play. After Dec 25 the featured
  // slot falls back to Item of the Day. Dates are re-checked at the end of
  // each loop, so no manual swap or page reload is needed when the calendar rolls over.
  playlist: [
    { type: 'video', src: 'videos/01-baseball-softball-01.mp4' },
    { type: 'live', widget: 'blackfriday', duration: 12, endDate: '2026-11-26' },   // info (featured) countdown through Thu
    { type: 'image', src: 'images/black-friday-sale.jpg', duration: 12, startDate: '2026-11-27', endDate: '2026-11-27' },
    { type: 'image', src: 'images/bogo-weekend.jpg', duration: 12, startDate: '2026-11-28', endDate: '2026-11-29' },
    { type: 'image', src: 'images/gift-of-sport.jpg', duration: 12, startDate: '2026-11-30', endDate: '2026-12-25' },
    { type: 'live', widget: 'item', duration: 12, startDate: '2026-12-26' },   // info (featured) after the holiday promo
    { type: 'video', src: 'videos/02-baseball-softball-02.mp4' },
    { type: 'image', src: 'images/return-credit-policy.jpg', duration: 8 },   // info
    { type: 'image', src: 'images/follow-us.jpg', duration: 8 },   // social
    { type: 'video', src: 'videos/03-disc-golf-01.mp4' },
    { type: 'live', widget: 'item', duration: 12 },   // info (featured)
    { type: 'video', src: 'videos/04-disc-golf-02.mp4' },
    { type: 'live', widget: 'weather', duration: 12 },   // info
    { type: 'live', widget: 'scores', duration: 14 },   // sports scores
    { type: 'image', src: 'images/feed-2026-12-21-we-buy-used-hockey-gear.jpg', duration: 8 },   // social
    { type: 'video', src: 'videos/05-fitness-01.mp4' },
    { type: 'live', widget: 'blackfriday', duration: 12, endDate: '2026-11-26' },   // info (featured) countdown through Thu
    { type: 'image', src: 'images/black-friday-sale.jpg', duration: 12, startDate: '2026-11-27', endDate: '2026-11-27' },
    { type: 'image', src: 'images/bogo-weekend.jpg', duration: 12, startDate: '2026-11-28', endDate: '2026-11-29' },
    { type: 'image', src: 'images/gift-of-sport.jpg', duration: 12, startDate: '2026-11-30', endDate: '2026-12-25' },
    { type: 'live', widget: 'item', duration: 12, startDate: '2026-12-26' },   // info (featured) after the holiday promo
    { type: 'video', src: 'videos/06-football-01.mp4' },
    { type: 'live', widget: 'buying', duration: 12 },   // info
    { type: 'image', src: 'images/feed-2026-12-18-hit-the-slopes-for-less.jpg', duration: 8 },   // social
    { type: 'video', src: 'videos/07-general-01.mp4' },
    { type: 'live', widget: 'item', duration: 12 },   // info (featured)
    { type: 'video', src: 'videos/08-general-02.mp4' },
    { type: 'image', src: 'images/services-snow.jpg', duration: 8 },   // info
    { type: 'image', src: 'images/feed-2026-12-15-cash-in-on-outgrown-gear.jpg', duration: 8 },   // social
    { type: 'video', src: 'videos/09-general-03.mp4' },
    { type: 'live', widget: 'blackfriday', duration: 12, endDate: '2026-11-26' },   // info (featured) countdown through Thu
    { type: 'image', src: 'images/black-friday-sale.jpg', duration: 12, startDate: '2026-11-27', endDate: '2026-11-27' },
    { type: 'image', src: 'images/bogo-weekend.jpg', duration: 12, startDate: '2026-11-28', endDate: '2026-11-29' },
    { type: 'image', src: 'images/gift-of-sport.jpg', duration: 12, startDate: '2026-11-30', endDate: '2026-12-25' },
    { type: 'live', widget: 'item', duration: 12, startDate: '2026-12-26' },   // info (featured) after the holiday promo
    { type: 'video', src: 'videos/10-golf-01.mp4' },
    { type: 'live', widget: 'snow-socal', duration: 12 },   // info
    { type: 'image', src: 'images/feed-2026-12-20-turn-old-skates-into-holiday-cash.jpg', duration: 8 },   // social
    { type: 'video', src: 'videos/11-golf-02.mp4' },
    { type: 'live', widget: 'item', duration: 12 },   // info (featured)
    { type: 'video', src: 'videos/12-hockey-02.mp4' },
    { type: 'live', widget: 'reviews', duration: 12 },   // info
    { type: 'live', widget: 'scores', duration: 14 },   // sports scores
    { type: 'image', src: 'images/follow-us.jpg', duration: 8 },   // social
    { type: 'video', src: 'videos/13-hockey-ccm-01.mp4' },
    { type: 'live', widget: 'blackfriday', duration: 12, endDate: '2026-11-26' },   // info (featured) countdown through Thu
    { type: 'image', src: 'images/black-friday-sale.jpg', duration: 12, startDate: '2026-11-27', endDate: '2026-11-27' },
    { type: 'image', src: 'images/bogo-weekend.jpg', duration: 12, startDate: '2026-11-28', endDate: '2026-11-29' },
    { type: 'image', src: 'images/gift-of-sport.jpg', duration: 12, startDate: '2026-11-30', endDate: '2026-12-25' },
    { type: 'live', widget: 'item', duration: 12, startDate: '2026-12-26' },   // info (featured) after the holiday promo
    { type: 'video', src: 'videos/14-holidays.mp4' },
    { type: 'image', src: 'images/services-bicycle.jpg', duration: 8 },   // info
    { type: 'image', src: 'images/feed-2026-12-17-wrap-them-in-warm.jpg', duration: 8 },   // social
    { type: 'video', src: 'videos/15-lacrosse-01.mp4' },
    { type: 'live', widget: 'item', duration: 12 },   // info (featured)
    { type: 'video', src: 'videos/16-shop-online-01.mp4' },
    { type: 'live', widget: 'snow-west', duration: 12 },   // info
    { type: 'image', src: 'images/feed-2026-12-14-gifts-that-get-played-with.jpg', duration: 8 },   // social
    { type: 'video', src: 'videos/17-snow-sports-01.mp4' },
    { type: 'live', widget: 'blackfriday', duration: 12, endDate: '2026-11-26' },   // info (featured) countdown through Thu
    { type: 'image', src: 'images/black-friday-sale.jpg', duration: 12, startDate: '2026-11-27', endDate: '2026-11-27' },
    { type: 'image', src: 'images/bogo-weekend.jpg', duration: 12, startDate: '2026-11-28', endDate: '2026-11-29' },
    { type: 'image', src: 'images/gift-of-sport.jpg', duration: 12, startDate: '2026-11-30', endDate: '2026-12-25' },
    { type: 'live', widget: 'item', duration: 12, startDate: '2026-12-26' },   // info (featured) after the holiday promo
    { type: 'video', src: 'videos/18-snow-sports-02.mp4' },
    { type: 'live', widget: 'textjoin', duration: 12 },   // info
    { type: 'image', src: 'images/feed-2026-12-19-cash-for-your-hockey-gear.jpg', duration: 8 },   // social
    { type: 'video', src: 'videos/19-soccer-01.mp4' },
    { type: 'live', widget: 'item', duration: 12 },   // info (featured)
    { type: 'video', src: 'videos/20-pias-brand-commercial.mp4' },
    { type: 'live', widget: 'surf', duration: 12 },   // info
    { type: 'live', widget: 'scores', duration: 14 },   // sports scores
    { type: 'image', src: 'images/feed-2026-12-16-snow-gifts-for-less.jpg', duration: 8 },   // social
    { type: 'video', src: 'videos/21-pias-sustainability-commercial.mp4' },
    { type: 'live', widget: 'blackfriday', duration: 12, endDate: '2026-11-26' },   // info (featured) countdown through Thu
    { type: 'image', src: 'images/black-friday-sale.jpg', duration: 12, startDate: '2026-11-27', endDate: '2026-11-27' },
    { type: 'image', src: 'images/bogo-weekend.jpg', duration: 12, startDate: '2026-11-28', endDate: '2026-11-29' },
    { type: 'image', src: 'images/gift-of-sport.jpg', duration: 12, startDate: '2026-11-30', endDate: '2026-12-25' },
    { type: 'live', widget: 'item', duration: 12, startDate: '2026-12-26' },   // info (featured) after the holiday promo
  ],
  // ---- Black Friday countdown slide (widget 'blackfriday') ----
  // Counts down using Pacific time. Hides itself automatically after hideAfter.
  blackFriday: {
    label: 'Black Friday · Fri Nov 27',
    date: '2026-11-27',                       // sale day, YYYY-MM-DD
    hideAfter: '2026-11-27T19:00:00-08:00',   // stop showing after 7pm PT that day
    image: 'images/black-friday-art.jpg',
    saveTheDate: 'Save the date',             // shown every day BEFORE the sale (no discounts)
    showOffersOnSaleDay: true,                // true = on Fri 11/27 (PT) show the offers below; false = keep "Save the date"
    offers: [                                 // ONLY shown on the sale day; first line shows biggest
      { deal: '50% Off One Item', when: '10am–1pm' },
      { deal: '30% Off One Item', when: 'the rest of the day' },
    ],
    hours: 'Open 10am–7pm',
    note: 'Closed Thanksgiving, Thu 11/26',  // shown before the sale day
    finePrint: 'Restrictions apply. See store for details.',  // sale day only
  },
  // ---- "We're buying right now" slide (widget 'buying') ----
  // Edit the wants list each season: one quoted item per line.
  // Style: big titles use Title Case (lowercase a, an, the, at, of, for, to, in, on, or, and, by unless first).
  buying: {
    kicker: "Most Wanted",
    title: 'We Pay Cash or Trade for Your Gear',
    wants: [
      'Skis, Snowboards, Boots & Bindings',
      'Adult Ice & Roller Hockey Skates',
      'Adult Hockey Protective & Hockey Sticks',
      'Youth & Adult Cleats',
      'Premium Pro-Line Golf Clubs',
      'Dumbells, Barbells, Kettlebells & Olympic Plates',
    ],
    cta: 'Bring It In Today',
    hours: 'Mon–Fri 10–7 · Sat 10–6 · Sun 11–5',
  },
  // ---- Text-to-join slide (widget 'textjoin') ----
  textJoin: {
    lead: 'Get Deals & Trade-In Offers by Text',
    keyword: 'TRADEIN',
    number: '578-277',
    finePrint: 'Msg & data rates may apply. Reply STOP to opt out.',
  },
  // ---- Google reviews slide (widget 'reviews') ----
  // Quotes rotate each time the slide plays. Use exact review text, first name + last initial.
  reviews: {
    kicker: 'Google reviews',
    title: '4.3 ★ on Google · 220+ Reviews',
    quotes: [
      { text: 'Stellar service with tons and tons of goodies!', name: 'Tim R.' },
      { text: 'Always super helpful and informative', name: 'Ken W.' },
    ],
    qr: 'images/qr-google-review.png',        // opens Google "write a review" for our store
    qrLabel: 'Scan to Leave Us a Review',
  },
  // Change the words inside quotes; add/remove whole lines for messages.
  tickerMessages: [
    'New items may be returned in new condition within 14 days with receipt',
    'All sales of used equipment are final',
    'We service what we sell!',
    'We buy used sports gear every day: bring it in for cash or trade. Trade In, Trade Up!',
    'Hours: Open Mon–Fri 10am–7pm, Sat 10am–6pm, Sun 11am–5pm',
    'Shop in store: 9925 Carmel Mountain Rd · Call Us: (858) 695-3030 · Social: @PIASSanDiego · Shop Online: www.playitagainsportsscrippsmesa.com',
  ],
  tickerSpeed: 85, // Pixels per second; increase to scroll faster.
  tickerPosition: 'bottom', // 'bottom' or 'top'; always OUTSIDE the video.
  reloadHours: 4, // Automatic refresh for updates; 0 disables it.
};
