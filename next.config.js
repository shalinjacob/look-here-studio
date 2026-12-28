/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      // Light-Cast Mirror Disc and Space Cat Tee withdrawn (Nov 2026)
      { source: "/objects/tee-space-cat", destination: "/small-runs", permanent: true },
      { source: "/objects/mirror-discs", destination: "/small-runs", permanent: true },
      // Spotted Cat Fabric Panel withdrawn (Nov 2026)
      { source: "/objects/spotted-cat-fabric-panel", destination: "/small-runs", permanent: true },
      // I Saw That Mug withdrawn (Nov 2026)
      { source: "/objects/i-saw-that-mug", destination: "/small-runs", permanent: true },
      // Kid's Name Board withdrawn (Nov 2026)
      { source: "/objects/kids-name-board", destination: "/small-runs", permanent: true },
      // KISS Wall Piece became one option of Four-Letter Words (Oct 2026)
      { source: "/objects/kiss-wall-piece", destination: "/objects/four-letter-words", permanent: true },
      // Corner Frame withdrawn from the catalogue (Oct 2026)
      { source: "/objects/corner-frame", destination: "/objects", permanent: true },
      // Off The Wall section removed (Oct 2026)
      { source: "/off-the-wall", destination: "/small-runs", permanent: true },
      { source: "/objects/tee-stay-weird", destination: "/small-runs", permanent: true },
      { source: "/objects/tee-crane", destination: "/small-runs", permanent: true },
      { source: "/objects/tee-horse", destination: "/small-runs", permanent: true },
      { source: "/objects/tee-woman-cheetah", destination: "/small-runs", permanent: true },
      { source: "/objects/tee-skull-roses", destination: "/small-runs", permanent: true },
      { source: "/objects/tee-reaper-stay-positive", destination: "/small-runs", permanent: true },
      { source: "/objects/tee-nuns-umbrella", destination: "/small-runs", permanent: true },
      { source: "/objects/tee-dancing-skeletons", destination: "/small-runs", permanent: true },
      { source: "/objects/tee-renaissance-cat", destination: "/small-runs", permanent: true },
      { source: "/objects/tee-good-boys", destination: "/small-runs", permanent: true },
      // Tees without owner photos withdrawn (Oct 2026)
      { source: "/objects/tee-cat-butterfly", destination: "/small-runs", permanent: true },
      { source: "/objects/tee-astronaut", destination: "/small-runs", permanent: true },
      { source: "/objects/tee-margarita", destination: "/small-runs", permanent: true },
      { source: "/objects/tee-carnation", destination: "/small-runs", permanent: true },
      { source: "/objects/tee-winged-skeleton", destination: "/small-runs", permanent: true },
      { source: "/objects/tee-snake-knot", destination: "/small-runs", permanent: true },
      { source: "/objects/tee-no-rules", destination: "/small-runs", permanent: true },
      { source: "/objects/tee-more-colour", destination: "/small-runs", permanent: true },
      { source: "/objects/tee-less-sense", destination: "/small-runs", permanent: true },
      { source: "/objects/tee-little-joys", destination: "/small-runs", permanent: true },
      { source: "/objects/tee-more-room", destination: "/small-runs", permanent: true },
      // Secret Santa page off until next season (Dec 2026): temporary, so the address can come back
      { source: "/secret-santa-gifts", destination: "/gift-guide", permanent: false },
      // Christmas pages and posts removed (Dec 2026)
      { source: "/christmas-gifts", destination: "/gift-guide", permanent: false },
      { source: "/journal/secret-santa-gifts-under-1000", destination: "/journal", permanent: false },
      { source: "/journal/secret-santa-gifts-under-500", destination: "/journal", permanent: false },
      { source: "/journal/christmas-gifts-not-candles-mugs-hampers", destination: "/journal", permanent: false },
      { source: "/journal/christmas-gifts-for-specific-taste", destination: "/journal", permanent: false },
      { source: "/journal/christmas-gifts-for-home-lovers", destination: "/journal", permanent: false },
      // Festival 01 / Diwali range removed (Sep-Oct 2026): send old links somewhere useful
      { source: "/collections/festival-01", destination: "/gift-guide", permanent: true },
      { source: "/collections/festival", destination: "/gift-guide", permanent: true },
      { source: "/objects/diya-toran", destination: "/objects", permanent: true },
      { source: "/objects/diya-ring-toran", destination: "/objects", permanent: true },
      { source: "/objects/knot-toran", destination: "/objects", permanent: true },
      { source: "/objects/kolam-coasters", destination: "/objects/patterned-coasters", permanent: true },
      { source: "/objects/leaf-coasters", destination: "/objects/patterned-coasters", permanent: true },
      { source: "/objects/motif-coasters", destination: "/objects/patterned-coasters", permanent: true },
      { source: "/objects/kolam-constellation", destination: "/objects", permanent: true },
      { source: "/objects/jasmine-at-dusk", destination: "/objects", permanent: true },
      { source: "/objects/the-threshold", destination: "/objects", permanent: true },
      { source: "/journal/a-house-full-of-light", destination: "/journal", permanent: true },
      // Column Light, Wave Shelf, Sculptural Lamp withdrawn (Oct 2026)
      { source: "/objects/column-light", destination: "/objects", permanent: true },
      { source: "/objects/wave-shelf", destination: "/objects/clear-ledge", permanent: true },
      { source: "/objects/sculptural-lamp", destination: "/lamps", permanent: false },
      // Acrylic Lamp not ready yet (Dec 2026): temporary, so the address can come back
      { source: "/objects/acrylic-lamp", destination: "/lamps", permanent: false },
      // /collections has no index page of its own (Google probes it from /collections/editions)
      { source: "/collections", destination: "/collections/editions", permanent: true },
      // journal post renamed (Diwali wording dropped)
      { source: "/journal/unique-diwali-gift-ideas-for-home", destination: "/journal/unique-gift-ideas-for-home", permanent: true },
      // Gift Promise removed (Oct 2026)
      { source: "/gift-promise", destination: "/gift-guide", permanent: true },
      { source: "/gift-promise/card", destination: "/gift-guide", permanent: true },
      // Process merged into Why Look Here (Oct 2026)
      { source: "/process", destination: "/why-look-here#process", permanent: true },
    ];
  },
};

module.exports = nextConfig;
