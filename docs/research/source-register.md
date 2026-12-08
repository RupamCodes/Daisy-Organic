# Source register

**Research date:** 2026-12-08

**Research window:** approximately 09:30–10:50 UTC

**Purpose:** preserve where each claim came from, how it was accessed and what it cannot prove. This register is evidence for a private demonstration, not a legal clearance record.

## 1. Evidence classes

| Class | Meaning | Permitted use in D01 |
|---|---|---|
| **Independently observed** | Page content or interface state inspected directly on the named date | Record as observed, with URL and access method |
| **Seller-reported** | A marketplace listing, seller profile or supplier description says it | Record as a claim; do not repeat as verified fact |
| **Requester-supplied prior observation** | The D01 brief describes packaging seen earlier | Label as prior observation, dated to the brief and not re-verified in D01 |
| **Third-party record** | A mirror, directory record or secondary database | Record with the original authority identified; mark verification pending |
| **Assumption / hypothesis** | A design or product inference not established by a source | Label explicitly; never publish as fact |
| **Excluded / unresolved** | Insufficient association, conflicting evidence or access failure | Preserve in research notes; do not publish |

“In Stock”, prices, MOQ, delivery times and supply ability on TradeIndia are **seller or marketplace labels**. They were not independently audited during D01.

## 2. Business and product sources

| ID | Source | URL | Accessed | Result | Evidential limits |
|---|---|---|---|---|---|
| S00 | D01 research brief — prior packaging observations | Not applicable | 2026-12-08 | P001: 50 g white tube with purple-magenta graphics. P002: 50 g white tube with pink butterfly graphics. P003: 50 g white tube with cyan-blue graphics; photograph identifies Anti Acne Gel. P004: 50 g white tube with dark purple dotted graphics | Supplied by the requester; not independently re-inspected in D01. The named products, prices and URLs were cross-checked against S02–S05, but the pack descriptions were not |
| S01 | TradeIndia seller profile — Rupnagar Organics | https://www.tradeindia.com/rupnagar-organics-21157811/ | 2026-12-08 | HTTP content retrieved; profile and six listed products visible | Marketplace profile is seller-managed. “Registered in 2018”, proprietor, address, rating and product count are marketplace data, not a company-registry extract |
| S02 | TradeIndia listing — Daisy Organic Anti Pimple Cream (P001) | https://www.tradeindia.com/products/daisy-organic-anti-pimple-cream-use-for-remove-pimple-for-face-pack-of-50gm-7758986.html | 2026-12-08 | HTTP 200; full listing and specification table retrieved | Wholesale listing; price/MOQ/stock/claims are seller-reported. Image itself inaccessible (S13) |
| S03 | TradeIndia listing — De Pigmentation Organic Cream (P002) | https://www.tradeindia.com/products/de-pigmentation-organic-cream-use-for-all-skin-type-pack-of-50gm-7758668.html | 2026-12-08 | HTTP 200; full listing and specification table retrieved | Same limits as S02; product name does not include “Daisy” in the H1 but listing JSON/product title does |
| S04 | TradeIndia listing — Daisy Organic Anti Acne Cream (P003) | https://www.tradeindia.com/products/daisy-organic-anti-acne-cream-use-for-all-skin-type-use-for-spots-7758919.html | 2026-12-08 | HTTP 200; H1/specifications say Cream; earlier visual observation of the supplied image recorded Gel | Listing and image appear to conflict. Do not normalize to one format without owner confirmation |
| S05 | TradeIndia listing — Daisy Organic Spot Reducer Face Lotion (P004) | https://www.tradeindia.com/products/daisy-organic-spot-reducer-lotion-use-for-all-skin-type-pack-of50gm-7758828.html | 2026-12-08 | HTTP 200; full listing and specification table retrieved | Internal description gives two different botanical lists; “OTC acne medication” is a seller claim |
| S06 | TradeIndia listing — Daisy Organic Hair Fall Resistance Shampoo | https://www.tradeindia.com/products/daisy-organic-hair-fall-resistance-shampoo-pack-of-200ml-use-for-hair-cleaning-7758735.html | 2026-12-08 | HTTP 200; full listing and specification table retrieved | Listing title/name says shampoo; specification field says Form: Oil. Unresolved |
| S07 | TradeIndia listing — SKYELLA Anti Dandruff Milky Shampoo | https://www.tradeindia.com/products/skyella-anti-dandruff-hair-fall-control-milky-shampoo-for-strong-hair-200-ml-7758567.html | 2026-12-08 | HTTP 200; internal conflicts observed | Title says SKYELLA/200 ml; volume field and image filename say 250 ml; shelf life says 1 month. No established Daisy relationship. Excluded |
| S08 | TradeIndia seller products page | https://www.tradeindia.com/rupnagar-organics-21157811/product-services.html | 2026-12-08 | Initial browser retrieval failed; a later `curl` re-check returned HTTP 200 | Contents were not re-enumerated after the re-check. Do not claim the six observed listings are the complete or current inventory |
| S09 | QuickCompany trademark record — application 3132732 | https://www.quickcompany.in/trademarks/3132732-daisy | 2026-12-08 | Accessible; DAISY word mark, Class 3, registered, proprietor Rupnagar Organics, filed 2015-12-21, valid to 2035-12-21 | Secondary mirror described as “IP India · live record”. Not the official register; no legal conclusion |
| S10 | IP India trademark public search | https://tmrsearch.ipindia.gov.in/tmrpublicsearch/ | 2026-12-08 | Official search landing page loaded; search requires email/mobile OTP and captcha | Official verification pending. Do not treat S09 as official confirmation |
| S11 | shopdaisyorganics.com | https://shopdaisyorganics.com/ | 2026-12-08 | Accessible; USD Shopify retailer with free shipping over $95 | Unrelated name collision unless a relationship is independently established. Excluded |
| S12 | daisyorganicstore.com | https://daisyorganicstore.com/ | 2026-12-08 | Accessible; Chennai/Daisy Hospital-associated store with INR catalogue | Unrelated name collision unless a relationship is independently established. Excluded |
| S13 | Supplier image host `tiimg.tistatic.com` | Example: https://tiimg.tistatic.com/fp/1/007/758/50-gram-pack-size-organic-anti-pimple-cream-for-all-skin-type--986.jpg | 2026-12-08 | Browser: `ERR_SSL_PROTOCOL_ERROR (-107)`. `curl`: TLS alert/internal error. Images did not render inside the listing either | No current visual inspection of supplier images. Do not bypass certificate checks or use an unofficial proxy. All image observations are labelled as earlier/low-confidence or omitted |
| S14 | NPM registry and official framework documentation | https://registry.npmjs.org/ and package documentation | 2026-12-08 | Versions and declared requirements retrieved | Registry metadata is not a build test. See [technology research](technology-research.md) |

### S02–S06 listing access note

The five Daisy-branded listing pages were retrieved successfully during the research window. The seller profile (S01) says the seller has six products; the sixth observed listing is S07 (SKYELLA), which is not included in the Daisy catalogue. No verified Daisy body-oil listing was found.

## 3. Source-specific observations

### S01 — Rupnagar Organics profile

- Marketplace name: **Rupnagar Organics**
- Location shown: Basudebpur More, Post+P.S.- Arambagh, Hooghly, West Bengal, 712601, India
- Proprietor shown: **Mr. Sushovan Chakraborty**
- “Registered in 2018” statement and “supplying & trading of Cosmetic items, cream, face wash etc.” are profile copy
- Rating shown: 5 (marketplace presentation; not treated as product-quality evidence)
- Profile lists six products; the visible set includes P001–P004, the Daisy shampoo (S06) and SKYELLA (S07)

### S09/S10 — trademark

The secondary record describes:

- Word mark: **DAISY**
- Application: **3132732**
- Class: **3**
- Status: **Registered**
- Filed: **21 December 2015**
- Used since: **15 December 2015**
- Valid up to: **21 December 2035**
- Proprietor: **Rupnagar Organics**, Arambagh, Hooghly, West Bengal
- Goods/services: toiletries and cosmetics, face cream, face lotion, body cream, body lotion, essential oils, bleaching preparations, perfumery, hair oil, hair lotions and dentifrices (record truncated in retrieval)

The official IP India portal could not be searched without OTP/captcha. This is a research lead requiring professional/official verification before any brand, packaging or commercial use. It is not a conclusion about current ownership or the right to use the name.

### S11/S12 — name collisions

Both sites use “Daisy Organic” in a way that could confuse a reader. Neither was found to have a documented relationship with Rupnagar Organics. The project therefore names the intended subject precisely as **Daisy Organic products listed by Rupnagar Organics** and excludes both sites from the catalogue and brand story.

## 4. Access failures and non-actions

- **Supplier images:** not bypassed. TLS errors were recorded rather than disabling verification or switching to an unverified mirror.
- **Official trademark search:** not automated around OTP/captcha. Verification remains pending.
- **TradeIndia product-services page:** retrieval failed; no claim is made that the six observed listings are the seller’s complete or current inventory.
- **Search engines:** external search was unreliable (HTTP 402/transport errors); findings rely on direct pages and the seller’s own navigation where available. Research is therefore bounded and not an exhaustive web survey.
- **No purchase, enquiry, call, message or contact** was made to the seller or any brand.

## 5. Reproducibility checklist

For any future verification:

1. Re-open S01 and record the visible product count and any changed product names.
2. Re-open S02–S06 and capture the specification tables and seller copy with a timestamp.
3. Confirm whether the supplier image host is reachable with a valid certificate before making visual claims.
4. Verify the trademark through the official IP India search or a qualified professional.
5. Confirm with the owner whether SKYELLA is related, unrelated or a mistaken listing.
6. Confirm whether a Daisy body oil exists; do not infer one from generic “body lotions” copy.
