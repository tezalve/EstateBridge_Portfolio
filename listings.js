/* =====================================================================
   EstateBridge — PROPERTY LISTINGS
   ---------------------------------------------------------------------
   This is the only file you edit to add, change or remove properties.

   TO ADD A PROPERTY
     1. Copy one { ... } block below (from "{" to "},") and paste it
        at the top of the list.
     2. Give it a new id (EB-1009, EB-1010 ...). The id appears on the
        site and in WhatsApp messages, so buyers can quote it.
     3. Put its photos in  images/listings/  and list the file names
        in "photos". First photo = the card cover. Landscape works best
        (about 1600 x 1067 px, .jpg or .webp, under 400 KB each).
     4. Save, then run deploy.bat.

   TO MARK A PROPERTY SOLD      set   sold: true
   TO REMOVE A PROPERTY         delete its whole { ... }, block
   TO PIN TO "FEATURED"         set   featured: true

   FIELD GUIDE
     category   "residential" | "commercial" | "land"
     type       free text shown on the card, e.g. "Apartment",
                "Duplex", "Office floor", "Shop", "Showroom",
                "Factory / warehouse", "Residential plot", "Land"
     area       neighbourhood used by the Area filter (keep spelling
                consistent: "Uttara", "Bashundhara R/A", "Mirpur" ...)
     location   fuller address line shown on the card
     price      number in Taka, no commas (12500000 = 1.25 Crore).
                Use 0 for "Price on request".
     priceNote  optional, e.g. "Negotiable", "Per katha", "Fixed"
     size       number;   sizeUnit  "sqft" | "katha" | "decimal" | "bigha"
     beds, baths, parking, floor, facing, handover — optional; leave
                out what doesn't apply (land has no beds).
     features   short bullet points
     description  a few sentences
     title_bn, description_bn  — optional Bangla versions
     map        optional Google Maps link to the property
     sample     true only on the demo listings below — delete these
                demo blocks once your real listings are in.
   ===================================================================== */

window.LISTINGS = [

  {
    id: "EB-1001",
    sample: true,
    featured: true,
    sold: false,
    category: "residential",
    type: "Apartment",
    title: "South-facing 3-bed apartment near Sector 7 park",
    title_bn: "সেক্টর ৭ পার্কের কাছে দক্ষিণমুখী ৩ বেডের অ্যাপার্টমেন্ট",
    area: "Uttara",
    location: "Sector 7, Uttara, Dhaka",
    price: 14500000,
    priceNote: "Negotiable",
    size: 1450,
    sizeUnit: "sqft",
    beds: 3,
    baths: 3,
    parking: 1,
    floor: "5th of 9",
    facing: "South",
    handover: "Ready",
    features: ["Lift and generator", "Gas line", "24/7 security", "Close to Rajlakshmi"],
    description: "Bright corner unit on a quiet road, two minutes from the Sector 7 park. Three bedrooms with attached baths, a separate dining space and a wide south-facing balcony. The building has a lift, full generator backup and a reserved car park.",
    photos: [],
    map: ""
  },

  {
    id: "EB-1002",
    sample: true,
    featured: true,
    sold: false,
    category: "land",
    type: "Residential plot",
    title: "5 katha plot on a 30 ft road, ready for construction",
    title_bn: "৩০ ফুট রাস্তায় ৫ কাঠা প্লট, নির্মাণের জন্য প্রস্তুত",
    area: "Purbachal",
    location: "Sector 11, Purbachal New Town",
    price: 0,
    priceNote: "Price on request",
    size: 5,
    sizeUnit: "katha",
    facing: "North",
    handover: "Immediate",
    features: ["RAJUK allotment", "Mutation done", "30 ft road", "Electricity nearby"],
    description: "Level, boundary-marked plot in an established Purbachal sector with neighbouring buildings already up. Papers are in order and available for inspection before any commitment.",
    photos: [],
    map: ""
  },

  {
    id: "EB-1003",
    sample: true,
    featured: true,
    sold: false,
    category: "commercial",
    type: "Office floor",
    title: "Full office floor on Gulshan Avenue",
    title_bn: "গুলশান অ্যাভিনিউতে পূর্ণ অফিস ফ্লোর",
    area: "Gulshan",
    location: "Gulshan Avenue, Gulshan 1, Dhaka",
    price: 85000000,
    priceNote: "Negotiable",
    size: 3200,
    sizeUnit: "sqft",
    baths: 4,
    parking: 3,
    floor: "8th of 14",
    handover: "Ready",
    features: ["Central AC provision", "2 passenger lifts", "Full generator", "Car parking x3"],
    description: "Open-plan commercial floor in a well-run office building on the avenue. Clear floor plate that suits a corporate office or bank branch, with three dedicated parking spaces.",
    photos: [],
    map: ""
  },

  {
    id: "EB-1004",
    sample: true,
    featured: false,
    sold: false,
    category: "residential",
    type: "Apartment",
    title: "Family 4-bed apartment with lake view",
    title_bn: "লেক ভিউ সহ ৪ বেডের পারিবারিক অ্যাপার্টমেন্ট",
    area: "Bashundhara R/A",
    location: "Block D, Bashundhara R/A, Dhaka",
    price: 28000000,
    priceNote: "",
    size: 2250,
    sizeUnit: "sqft",
    beds: 4,
    baths: 4,
    parking: 1,
    floor: "6th of 10",
    facing: "East",
    handover: "Ready",
    features: ["Lake view", "Servant room", "Rooftop community space", "Gym"],
    description: "Spacious four-bedroom home with a family living room, formal drawing room and a servant room with its own bath. The east-facing balconies overlook the lake.",
    photos: [],
    map: ""
  },

  {
    id: "EB-1005",
    sample: true,
    featured: false,
    sold: false,
    category: "commercial",
    type: "Shop",
    title: "Ground-floor shop on the main road",
    title_bn: "মেইন রোডে নিচতলার দোকান",
    area: "Mirpur",
    location: "Mirpur 10 Circle, Dhaka",
    price: 9500000,
    priceNote: "Fixed",
    size: 420,
    sizeUnit: "sqft",
    floor: "Ground",
    handover: "Ready",
    features: ["Road frontage", "Heavy footfall", "Shutter and glass front"],
    description: "Street-facing retail unit a short walk from the metro station. Suits a pharmacy, mobile shop or food outlet.",
    photos: [],
    map: ""
  },

  {
    id: "EB-1006",
    sample: true,
    featured: false,
    sold: false,
    category: "land",
    type: "Land",
    title: "Highway-side land suitable for factory or warehouse",
    title_bn: "মহাসড়কের পাশে কারখানা বা গুদামের উপযোগী জমি",
    area: "Gazipur",
    location: "Near Dhaka–Mymensingh Highway, Gazipur",
    price: 1200000,
    priceNote: "Per decimal",
    size: 120,
    sizeUnit: "decimal",
    handover: "Immediate",
    features: ["Highway access", "High land, no flooding", "Clear title"],
    description: "Contiguous parcel with direct access from a connecting road off the highway. Suitable for a factory, warehouse or logistics yard.",
    photos: [],
    map: ""
  },

  {
    id: "EB-1007",
    sample: true,
    featured: false,
    sold: false,
    category: "commercial",
    type: "Factory / warehouse",
    title: "Ready factory building with 3-phase power",
    title_bn: "৩-ফেজ বিদ্যুৎ সহ প্রস্তুত কারখানা ভবন",
    area: "Ashulia",
    location: "Zirabo, Ashulia, Savar",
    price: 0,
    priceNote: "Price on request",
    size: 24000,
    sizeUnit: "sqft",
    handover: "Ready",
    features: ["3-phase power line", "Covered van access", "Boundary wall", "Near EPZ"],
    description: "Three-storey industrial building with wide stairwells and loading space for covered vans. Suits garments, packaging or light manufacturing.",
    photos: [],
    map: ""
  },

  {
    id: "EB-1008",
    sample: true,
    featured: false,
    sold: true,
    category: "residential",
    type: "Duplex",
    title: "Duplex penthouse with private roof garden",
    title_bn: "ব্যক্তিগত ছাদ বাগান সহ ডুপ্লেক্স পেন্টহাউস",
    area: "Uttara",
    location: "Sector 4, Uttara, Dhaka",
    price: 42000000,
    priceNote: "",
    size: 3600,
    sizeUnit: "sqft",
    beds: 5,
    baths: 5,
    parking: 2,
    floor: "Top two floors",
    facing: "South",
    handover: "Ready",
    features: ["Private roof garden", "Double-height living", "2 car parks"],
    description: "Shown here as an example of how a sold listing appears.",
    photos: [],
    map: ""
  }

];
