/* Daisy Organic — D02 concept prototype data
   Only fields evidenced in D01 are shown as facts. Unknowns stay explicitly unknown.
   This is not a product feed and must not be used as production commerce data. */

(function () {
  "use strict";

  const products = [
    {
      id: "P001",
      slug: "daisy-organic-anti-pimple-cream",
      name: "Anti Pimple Cream",
      fullName: "Daisy Organic Anti Pimple Cream",
      category: "Face",
      filter: ["face", "clarity"],
      format: "Cream",
      formatNote: "Listing says cream. Formula, directions and current pack are unconfirmed.",
      pack: "50 g",
      concerns: ["Breakouts", "Blackheads", "Whiteheads"],
      concernLabel: "Listed for breakouts, blackheads and whiteheads",
      accent: "#A83978",
      soft: "#F0DCE7",
      accentName: "Petal Magenta",
      packaging: "Prior observation: white tube with purple-magenta graphics. Not re-inspected in D02.",
      sellerReported: "Clary sage is named in the listing. No full INCI or concentration is published.",
      description: "A 50 g face cream listed for pimples, blackheads and whiteheads. The seller describes a clary-sage based formula; the complete formula, directions and current pack remain pending owner confirmation.",
      listingUrl: "https://www.tradeindia.com/products/daisy-organic-anti-pimple-cream-use-for-remove-pimple-for-face-pack-of-50gm-7758986.html",
      status: "Seller-listed research record",
      conflict: false,
      known: ["TradeIndia listing identity", "50 g pack size", "Wholesale listing price, not MRP", "Prior pack colour observation"],
      pending: ["Full INCI", "Directions and warnings", "Consumer price", "Current pack photograph and image rights", "Stock and batch data"],
      notAsserted: ["Efficacy", "Certification", "Dermatologist approval", "Safety guarantees"]
    },
    {
      id: "P002",
      slug: "daisy-organic-de-pigmentation-cream",
      name: "De Pigmentation Cream",
      fullName: "Daisy Organic De Pigmentation Cream",
      category: "Face",
      filter: ["face", "tone"],
      format: "Cream",
      formatNote: "Listing says cream. The formula is not fully declared and contains an internal conflict.",
      pack: "50 g",
      concerns: ["Pigmentation", "Dark spots", "Uneven tone"],
      concernLabel: "Listed for pigmentation and uneven tone",
      accent: "#A6506C",
      soft: "#F2DFE4",
      accentName: "Rose",
      packaging: "Prior observation: white tube with pink butterfly graphics. Not re-inspected in D02.",
      sellerReported: "The specification says “Minerals”; the description claims a high percentage of vitamin C. Neither is a complete declaration.",
      description: "A 50 g face cream listed for pigmentation and uneven tone. The listing names minerals and vitamin C but gives no complete formula. Fairness and “no side effects” language in the seller copy is not repeated here.",
      listingUrl: "https://www.tradeindia.com/products/de-pigmentation-organic-cream-use-for-all-skin-type-pack-of-50gm-7758668.html",
      status: "Seller-listed research record",
      conflict: true,
      conflictLabel: "Formula conflict",
      known: ["TradeIndia listing identity", "50 g pack size", "Wholesale listing price, not MRP", "Prior pack colour observation"],
      pending: ["Full INCI and vitamin C concentration", "Directions and warnings", "Consumer price", "Current pack photograph and image rights"],
      notAsserted: ["Skin lightening or fairness", "Efficacy", "Absence of side effects", "Certification"]
    },
    {
      id: "P003",
      slug: "daisy-organic-anti-acne-cream",
      name: "Anti Acne Cream / Gel",
      fullName: "Daisy Organic Anti Acne Cream",
      category: "Face",
      filter: ["face", "clarity"],
      format: "Cream / Gel",
      formatNote: "The listing says cream; a prior observation of the pack identifies gel. This remains unresolved.",
      pack: "50 g",
      concerns: ["Acne", "Spots", "Redness", "Oiliness"],
      concernLabel: "Listed for acne, spots and oiliness",
      accent: "#2E7784",
      soft: "#DDECEC",
      accentName: "Mineral Cyan",
      packaging: "Prior observation: white tube with cyan-blue graphics; the photograph identifies Anti Acne Gel. The seller colour field says black and is treated as unreliable.",
      sellerReported: "Aloe vera, rosehip oil, chamomile and lavender essential oil are named. No full INCI is published.",
      description: "A 50 g face product caught between two identities: the listing says cream, while a prior observation of the pack says gel. The format, full formula and label copy must be confirmed before this product can be shown as final.",
      listingUrl: "https://www.tradeindia.com/products/daisy-organic-anti-acne-cream-use-for-all-skin-type-use-for-spots-7758919.html",
      status: "Format conflict — owner confirmation required",
      conflict: true,
      conflictLabel: "Cream vs Gel",
      known: ["TradeIndia listing identity", "50 g pack size", "Wholesale listing price, not MRP", "Prior pack colour observation"],
      pending: ["Cream or gel", "Full INCI", "Directions and warnings", "Consumer price", "Current pack photograph and image rights"],
      notAsserted: ["“100% natural”", "Efficacy", "Certification", "Safety guarantees"]
    },
    {
      id: "P004",
      slug: "daisy-organic-spot-reducer-face-lotion",
      name: "Spot Reducer Face Lotion",
      fullName: "Daisy Organic Spot Reducer Face Lotion",
      category: "Face",
      filter: ["face", "tone"],
      format: "Lotion",
      formatNote: "The listing also uses “Face Cream”. Shelf life is not stated.",
      pack: "50 g",
      concerns: ["Spots", "Blemishes", "Redness"],
      concernLabel: "Listed for spots and blemishes",
      accent: "#59376B",
      soft: "#E6D9F2",
      accentName: "Deep Orchid",
      packaging: "Prior observation: white tube with dark purple dotted graphics. Not re-inspected in D02.",
      sellerReported: "Two different ingredient sentences appear in the listing: one names chamomile, calendula, green tea and witch hazel; another names eucalyptus, rosemary and lavender.",
      description: "A 50 g face lotion listed for spots and blemishes. The listing contains two conflicting ingredient sentences and no shelf life. “OTC acne medication” language is not repeated; regulatory classification is pending.",
      listingUrl: "https://www.tradeindia.com/products/daisy-organic-spot-reducer-lotion-use-for-all-skin-type-pack-of50gm-7758828.html",
      status: "Seller-listed research record",
      conflict: true,
      conflictLabel: "Ingredient conflict",
      known: ["TradeIndia listing identity", "50 g pack size", "Wholesale listing price, not MRP", "Prior pack colour observation"],
      pending: ["Which ingredient list is accurate", "Full INCI", "Shelf life", "Directions and warnings", "Consumer price", "Regulatory classification"],
      notAsserted: ["OTC medication status", "Efficacy", "Certification", "Safety guarantees"]
    },
    {
      id: "P005",
      slug: "daisy-organic-hair-fall-resistance-shampoo",
      name: "Hair Fall Resistance Shampoo",
      fullName: "Daisy Organic Hair Fall Resistance Shampoo",
      category: "Hair",
      filter: ["hair"],
      format: "Shampoo / Oil",
      formatNote: "The product name says shampoo; the seller’s Form field says Oil. “Black Oil” is undefined.",
      pack: "200 ml",
      concerns: ["Hair fall", "Hair strength"],
      concernLabel: "Listed for hair fall and hair strength",
      accent: "#5E7054",
      soft: "#E4E8DD",
      accentName: "Deep Sage",
      packaging: "No packaging observation was supplied. Do not infer a bottle colour or label design.",
      sellerReported: "The listing names no usable ingredient declaration. “Black Oil” appears in the title but is not defined.",
      description: "A 200 ml hair product listed as a shampoo, with an “Oil” form field in the same listing. The format, formula and the meaning of “Black Oil” are unresolved. No packaging observation exists.",
      listingUrl: "https://www.tradeindia.com/products/daisy-organic-hair-fall-resistance-shampoo-pack-of-200ml-use-for-hair-cleaning-7758735.html",
      status: "Format conflict — owner confirmation required",
      conflict: true,
      conflictLabel: "Shampoo vs Oil",
      known: ["TradeIndia listing identity", "200 ml pack size", "Wholesale listing price, not MRP"],
      pending: ["Shampoo or oil", "Meaning of “Black Oil”", "Full INCI", "Directions and warnings", "Consumer price", "Pack photograph and image rights"],
      notAsserted: ["Hair-growth claims", "Efficacy", "Certification", "Safety guarantees"]
    }
  ];

  const byId = Object.fromEntries(products.map((p) => [p.id, p]));

  const demoBag = [
    { id: "P001", qty: 1 },
    { id: "P003", qty: 1 }
  ];

  window.DAISY = {
    products,
    byId,
    demoBag,
    filters: [
      { id: "all", label: "All studies" },
      { id: "face", label: "Face" },
      { id: "hair", label: "Hair" },
      { id: "clarity", label: "Clarity" },
      { id: "tone", label: "Tone" }
    ],
    disclosure: "Independent, unofficial concept study. Not affiliated with or authorized by Rupnagar Organics or Daisy Organic. No products are for sale, no orders or payments are processed, and product information and imagery remain subject to owner confirmation."
  };
})();
