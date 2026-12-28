// The /gifts page: one very particular person per gift, in the order shown.
// Names and prices are not written here; they come from the catalogue by slug.

export interface SpecificGift {
  who: string;
  line: string;
  note: string;
  slug: string;
  image: string;
  fit?: "contain";
}

export const specificGifts: SpecificGift[] = [
  {
    who: "THE LIGHT SLEEPER",
    line: "Needs the fan on 5 and a second blanket.",
    note: "It’s the sound, apparently. A whole collection of fans on one tee, including the pedestal fan they took to the hostel.",
    slug: "tee-only-fans",
    image: "/small-runs/tee-only-fans.webp",
  },
  {
    who: "THE FOOD CRITIC",
    line: "Can tell you exactly where the porotta went downhill.",
    note: "“It was better when the uncle was making it.” Mona Lisa has clearly caught him on a good day.",
    slug: "mona-porotta",
    image: "/art/mona-porotta-art.webp",
  },
  {
    who: "THE WEDDING GUEST",
    line: "Has a designated cousin who intercepts all marriage enquiries.",
    note: "A portrait of the face they make when that cousin goes off to get ice cream.",
    slug: "not-taking-questions",
    image: "/art/not-taking-questions-art.webp",
  },
  {
    who: "THE HOST",
    line: "Makes you use a coaster at your own house.",
    note: "Give them four for ₹899. Pick a different pattern for each of the regulars at their table.",
    slug: "patterned-coasters",
    image: "/coasters/set-of-seven.webp", fit: "contain",
  },
  {
    who: "THE FILM BUFF",
    line: "Shushes you during Manichithrathazhu. Then says every line out loud.",
    note: "Give them a tiny piece of their favourite film for the fridge. They can do the interval scene while you get water.",
    slug: "starry-road-trip-magnet",
    image: "/small-runs/magnet-roadtrip-fridge-polaroid.webp", fit: "contain",
  },
  {
    who: "THE ARCHIVIST",
    line: "Wishes you at midnight with the one photo you begged them to delete in 2014.",
    note: "You know the strip from that night out? Slip it into this frame and give it a permanent address on their fridge.",
    slug: "photo-frame-magnet",
    image: "/small-runs/magnet-frame-lifestyle-trio.webp",
  },
  {
    who: "THE SCEPTIC",
    line: "Doesn’t believe in astrology. Needs his exact birth time, though.",
    note: "The Uninstall Astrology tee is for the friend who deleted the app and still gets the emails.",
    slug: "tee-uninstall-astrology",
    image: "/small-runs/tee-uninstall-astrology-worn-bed.webp",
  },
  {
    who: "THE PROUD PARENT",
    line: "Signs birthday cards “Love, Mum, Dad & Bruno” in three different handwritings.",
    note: "Put their pet on a tee. You already have 600 reference photos in the family group.",
    slug: "tee-custom-pet-parent",
    image: "/small-runs/tee-pet-parent-worn.webp",
  },
  {
    who: "THE NEW RECRUIT",
    line: "Said “just one game” and now owns three pickleball paddles.",
    note: "They’ve already added you to a 6 a.m. group called Dink Positive. Get them the tee. Mute the group.",
    slug: "tee-achaari-gend",
    image: "/small-runs/tee-achaari-gend-worn.webp",
  },
  {
    who: "THE CURATOR",
    line: "Moves one frame three inches to the left and sends you both photos.",
    note: "A clear ledge for the next 47 arrangements. For the record, the first one was better.",
    slug: "clear-ledge",
    image: "/lifestyle/clear-ledge-frames.webp",
  },
  {
    who: "THE FISH EXPERT",
    line: "Identifies the fish in your lunch photo before asking how you are.",
    note: "Give the family fish correspondent a Meen Girls print. Expect a voice note about the price per kilo.",
    slug: "meen-girls",
    image: "/art/meen-girls-art.webp",
  },
  {
    who: "THE CAT PERSON",
    line: "Would rather lose a leg than wake the cat.",
    note: "A sleeping cat they can hang on the wall. They’re finally free to get up and make tea.",
    slug: "cat-nap-print",
    image: "/small-runs/poster-catnap-window.webp",
  },
  {
    who: "THE SOFT LAUNCH",
    line: "Posted a second coffee cup on Stories and turned off replies.",
    note: "A little checked frame for the first photo with both faces in it. The fridge can be trusted.",
    slug: "oval-photo-frame-magnet",
    image: "/small-runs/magnet-oval-frame-fridge-blue.webp",
  },
  {
    who: "THE LATE ONE",
    line: "Texts “parking” from the shower.",
    note: "An orange wall clock big enough to catch their eye. We can’t promise it’ll change anything.",
    slug: "layer-clock",
    image: "/objects/layer-clock-front.webp",
  },
  {
    who: "THE NESTER",
    line: "Has a Pinterest board for a nursery. They’re still calling the baby “Bean”.",
    note: "A set of little daisies for the nursery wall. You’ve seen the board. You know which wall.",
    slug: "apricot-daisy-wall-stickers",
    image: "/small-runs/decal-daisies-bedroom.webp",
  },
  {
    who: "THE CHERRY PICKER",
    line: "Asks “are you eating that?” while lifting the cherry off your sundae.",
    note: "One Cherry Bomb for the fridge. You’re allowed to keep the cherry this time.",
    slug: "cherry-bomb-magnet",
    image: "/small-runs/magnet-cherry-fridge-white.webp", fit: "contain",
  },
  {
    who: "THE CHILLI FIEND",
    line: "Carries a tiny jar of achar on holiday “in case the food is sad.”",
    note: "A jar of chillies for the kitchen wall, right above the six open jars on the counter.",
    slug: "chilli-jar-print",
    image: "/small-runs/poster-chilli-kitchen.webp",
  },
  {
    who: "THE GYM BUDDY",
    line: "Makes you walk up the stairs first so they can review your squats.",
    note: "The capybara has seen your progress and would like to offer two words of encouragement.",
    slug: "nice-kundi",
    image: "/art/nice-kundi-art.webp",
  },
  {
    who: "THE RECIPE KEEPER",
    line: "Says “just a little pepper” and unscrews the whole lid.",
    note: "A kitchen print that captures the exact moment before everyone starts sneezing.",
    slug: "spilled-peppercorns-print",
    image: "/small-runs/poster-peppercorns-kitchen.webp",
  },
  {
    who: "THE OPTIMIST",
    line: "Bought a second planner in February because January’s handwriting was messy.",
    note: "This framed fabric piece says “Trying to get my shit together.” At least one thing is ready to hang.",
    slug: "trying-to-get-my-shit-together",
    image: "/small-runs/fabric-frame-a4-teal-wall.webp",
  },
  {
    who: "THE OVERDRESSER",
    line: "Asked what everyone was wearing. Ignored all six replies.",
    note: "A Chic Sheeps tee for the friend who wore a pleated skirt to come downstairs and collect a parcel.",
    slug: "tee-chic-sheeps",
    image: "/small-runs/tee-chic-sheeps-worn.webp",
  },
  {
    who: "THE GROUP ADMIN",
    line: "Replies “so who’s booking the cab?” after two people leave the group.",
    note: "The elephant in the room, finally acknowledged. In blue, for their living room.",
    slug: "elephant-in-the-room",
    image: "/art/elephant-in-the-room-art.webp",
  },
  {
    who: "THE OUTFIT CHECKER",
    line: "Checks their outfit in the dark microwave door before going out.",
    note: "Give them a Wavy Mirror for the hallway. Allow another ten minutes before leaving.",
    slug: "pink-wavy-mirror",
    image: "/objects/wavy-mirror-entrance.webp",
  },
  {
    who: "THE NEGOTIATOR",
    line: "Has a three-year-old who insists on choosing the colour of the sky.",
    note: "Rainbow wall stickers for the tiny art director. Best to get their sign-off on placement first.",
    slug: "rainbow-wall-stickers",
    image: "/small-runs/decal-rainbows-wall.webp",
  },
  {
    who: "THE ELEPHANT COLLECTOR",
    line: "Owns 23 elephants and can tell you which one came from Mysuru.",
    note: "Tiny gold ones for the wall. They ran out of shelf space around elephant number 16.",
    slug: "gold-elephant-decals",
    image: "/small-runs/decal-elephants-blue-wall.webp",
  },
  {
    who: "THE CAT’S STAFF",
    line: "Has to apologise to the cat after coming home smelling of another cat.",
    note: "A portrait of the aggrieved party, complete with an enormous bow. Hang it where visitors can see who’s in charge.",
    slug: "bitchaari",
    image: "/art/bitchaari-art.webp",
  },
  {
    who: "THE SENTIMENTAL ONE",
    line: "Kept the photo strip from your first date. And the parking receipt.",
    note: "Take it out of the back of their phone case and frame it. Yes, even the one where you blinked.",
    slug: "strip-frame",
    image: "/objects/strip-frame-1.webp",
  },
  {
    who: "THE BALCONY FARMER",
    line: "Grew one chilli and made everyone come outside to see it.",
    note: "A banana plant in sunglasses for the proud owner of a very small agricultural enterprise.",
    slug: "chilling-banana",
    image: "/art/chilling-banana-art.webp",
  },
  {
    who: "THE ROAD TRIP PLANNER",
    line: "Sends a 5:30 a.m. departure time and a breakfast stop 12 minutes from home.",
    note: "A light-up campervan print for the one who knows exactly where the good thatte idli is.",
    slug: "road-trip-in-bloom",
    image: "/objects/road-trip-in-bloom.webp",
  },
  {
    who: "THE REIGNING CHAMPION",
    line: "Still brings up the time they beat you at pickleball. It was doubles. You were partners.",
    note: "A shadow box for the paddle and medal. At least there’ll be a permanent record of which team won.",
    slug: "pickleball-shadow-box",
    image: "/objects/pickleball-shadow-box.webp",
  },
];
