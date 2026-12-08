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
   ===================================================================== */

window.LISTINGS = [

  {
    id: "EB-1001",
    featured: true,
    sold: false,
    category: "residential",
    type: "Apartment",
    title: "Sonargaon Palace – 1st floor, 1,650 sqft 3-bed apartment",
    title_bn: "সোনারগাঁও প্যালেস – ১ম তলা, ১,৬৫০ বর্গফুট ৩ বেডের অ্যাপার্টমেন্ট",
    area: "Uttara",
    location: "House 39, Road 12, Sector 12, Uttara, Dhaka",
    price: 0,
    priceNote: "Price on request",
    size: 1650,
    sizeUnit: "sqft",
    beds: 3,
    baths: 3,
    floor: "1st of G+6",
    handover: "Ready (completed 2023)",
    features: ["Single unit per floor", "2 balconies", "Drawing and dining", "Lift and generator", "24/7 CCTV and security", "Titas gas connection", "Rooftop garden with seating", "Marble staircase", "3 katha land"],
    description: "One apartment per floor in Sonargaon Palace, a G+6 building completed in 2023 on 3 katha of land in Sector 12, Uttara. The 1,650 sqft home has 3 bedrooms, 3 bathrooms, separate drawing and dining areas, a kitchen and 2 balconies. The building has a European-standard lift and generator with 24/7 backup, CCTV and security, Titas gas, premium European-standard fittings, a wide marble staircase and a rooftop garden with seating.",
    description_bn: "সেক্টর ১২, উত্তরায় ৩ কাঠা জমির ওপর ২০২৩ সালে সম্পন্ন G+6 ভবন সোনারগাঁও প্যালেস, প্রতি তলায় একটি করে অ্যাপার্টমেন্ট। ১,৬৫০ বর্গফুটের এই বাসায় ৩টি বেডরুম, ৩টি বাথরুম, আলাদা ড্রয়িং ও ডাইনিং, রান্নাঘর এবং ২টি বারান্দা। ভবনে রয়েছে ইউরোপিয়ান মানের লিফট ও জেনারেটর (২৪/৭ ব্যাকআপ), সিসিটিভি ও নিরাপত্তা, তিতাস গ্যাস, প্রিমিয়াম ফিটিংস, মার্বেলের প্রশস্ত সিঁড়ি এবং বসার ব্যবস্থাসহ রুফটপ গার্ডেন।",
    photos: ["sonargaon-01.webp", "sonargaon-02.webp", "sonargaon-03.webp", "sonargaon-04.webp", "sonargaon-05.webp", "sonargaon-06.webp", "sonargaon-07.webp", "sonargaon-08.webp", "sonargaon-09.webp", "sonargaon-10.webp", "sonargaon-11.webp", "sonargaon-12.webp", "sonargaon-13.webp", "sonargaon-14.webp", "sonargaon-15.webp", "sonargaon-16.webp", "sonargaon-17.webp", "sonargaon-18.webp", "sonargaon-19.webp", "sonargaon-20.webp", "sonargaon-21.webp", "sonargaon-22.webp", "sonargaon-23.webp", "sonargaon-24.webp", "sonargaon-25.webp", "sonargaon-26.webp"],
    map: "https://www.google.com/maps/search/?api=1&query=House+39+Road+12+Sector+12+Uttara+Dhaka"
  },

  {
    id: "EB-1002",
    featured: true,
    sold: false,
    category: "residential",
    type: "Apartment",
    title: "Sonargaon Palace – 2nd floor, 1,650 sqft 3-bed apartment",
    title_bn: "সোনারগাঁও প্যালেস – ২য় তলা, ১,৬৫০ বর্গফুট ৩ বেডের অ্যাপার্টমেন্ট",
    area: "Uttara",
    location: "House 39, Road 12, Sector 12, Uttara, Dhaka",
    price: 0,
    priceNote: "Price on request",
    size: 1650,
    sizeUnit: "sqft",
    beds: 3,
    baths: 3,
    floor: "2nd of G+6",
    handover: "Ready (completed 2023)",
    features: ["Single unit per floor", "2 balconies", "Drawing and dining", "Lift and generator", "24/7 CCTV and security", "Titas gas connection", "Rooftop garden with seating", "Marble staircase", "3 katha land"],
    description: "One apartment per floor in Sonargaon Palace, a G+6 building completed in 2023 on 3 katha of land in Sector 12, Uttara. The 1,650 sqft home has 3 bedrooms, 3 bathrooms, separate drawing and dining areas, a kitchen and 2 balconies. The building has a European-standard lift and generator with 24/7 backup, CCTV and security, Titas gas, premium European-standard fittings, a wide marble staircase and a rooftop garden with seating.",
    description_bn: "সেক্টর ১২, উত্তরায় ৩ কাঠা জমির ওপর ২০২৩ সালে সম্পন্ন G+6 ভবন সোনারগাঁও প্যালেস, প্রতি তলায় একটি করে অ্যাপার্টমেন্ট। ১,৬৫০ বর্গফুটের এই বাসায় ৩টি বেডরুম, ৩টি বাথরুম, আলাদা ড্রয়িং ও ডাইনিং, রান্নাঘর এবং ২টি বারান্দা। ভবনে রয়েছে ইউরোপিয়ান মানের লিফট ও জেনারেটর (২৪/৭ ব্যাকআপ), সিসিটিভি ও নিরাপত্তা, তিতাস গ্যাস, প্রিমিয়াম ফিটিংস, মার্বেলের প্রশস্ত সিঁড়ি এবং বসার ব্যবস্থাসহ রুফটপ গার্ডেন।",
    photos: ["sonargaon-01.webp", "sonargaon-02.webp", "sonargaon-03.webp", "sonargaon-04.webp", "sonargaon-05.webp", "sonargaon-06.webp", "sonargaon-07.webp", "sonargaon-08.webp", "sonargaon-09.webp", "sonargaon-10.webp", "sonargaon-11.webp", "sonargaon-12.webp", "sonargaon-13.webp", "sonargaon-14.webp", "sonargaon-15.webp", "sonargaon-16.webp", "sonargaon-17.webp", "sonargaon-18.webp", "sonargaon-19.webp", "sonargaon-20.webp", "sonargaon-21.webp", "sonargaon-22.webp", "sonargaon-23.webp", "sonargaon-24.webp", "sonargaon-25.webp", "sonargaon-26.webp"],
    map: "https://www.google.com/maps/search/?api=1&query=House+39+Road+12+Sector+12+Uttara+Dhaka"
  }

];
