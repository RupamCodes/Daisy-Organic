# Asset register

**Research date:** 2026-12-08

**Status:** no supplier or reference asset is licensed for use in the demonstration

## 1. Core rule

Publicly accessible product imagery is **not** automatically licensed for reproduction, modification, publication or use in a commercial demonstration. This repository stores original URLs and observations only. No supplier image, logo, packaging file or product cutout is bundled.

The supplier image host currently fails TLS verification on this machine. That failure was not bypassed. Consequently, this register does not claim a fresh visual inspection of any supplier image. The D01 brief contains prior packaging observations, recorded separately below.

## 2. Supplier product images

| Product | Original image URL | Listing alt / filename observation | Access status | Rights status | Use in repository |
|---|---|---|---|---|---|
| P001 Anti Pimple Cream | https://tiimg.tistatic.com/fp/1/007/758/50-gram-pack-size-organic-anti-pimple-cream-for-all-skin-type--986.jpg | Alt describes 50 g organic anti pimple cream; filename `...986.jpg` | Browser `ERR_SSL_PROTOCOL_ERROR (-107)`; `curl` TLS alert; image broken in listing | Supplier/marketplace image; no licence found | URL only |
| P002 De Pigmentation Cream | https://tiimg.tistatic.com/fp/1/007/758/daisy-organic-de-pigmentation-cream-for-all-skin-type--668.jpg | Filename identifies Daisy Organic; no dimensions or colour extracted | Same failure | Supplier/marketplace image; no licence found | URL only |
| P003 Anti Acne Cream/Gel | https://tiimg.tistatic.com/fp/1/007/758/50-gram-pack-size-daisy-organic-anti-acne-cream-for-all-skin-type--919.jpg | Alt says cream; earlier visual observation recorded gel; filename `...919.jpg` | Same failure | Supplier/marketplace image; no licence found | URL and conflict note only |
| P004 Spot Reducer Lotion | https://tiimg.tistatic.com/fp/1/007/758/50-gram-pack-size-daisy-organic-spot-reducer-face-lotion-for-all-skin-type--828.jpg | Alt describes 50 g spot reducer face lotion; filename `...828.jpg` | Same failure | Supplier/marketplace image; no licence found | URL only |
| P005 Shampoo | https://tiimg.tistatic.com/fp/1/007/758/daisy-organic-hair-fall-resistance-shampoo-pack-of-200ml-for-all-type-hair--735.jpg | Alt describes 200 ml hair fall resistance shampoo; filename `...735.jpg` | Same failure | Supplier/marketplace image; no licence found | URL only |
| SKYELLA observation (excluded) | https://tiimg.tistatic.com/fp/1/007/758/250-ml-pack-size-anti-dandruff-and-hair-fall-control-daisy-hair-shampoo-567.jpg | Filename says 250 ml and includes “daisy”; listing title says 200 ml/SKYELLA | Same failure | Supplier/marketplace image; no licence found; relationship unverified | URL only; excluded from catalogue |

### Technical observations

- The URLs are HTTP-accessible only in the sense that the listing page embeds them; the image host’s TLS negotiation failed in both Chromium and command-line retrieval.
- No image dimensions, file size, colour profile or resolution could be measured.
- The user’s earlier research pass recorded only the P003 gel/cream discrepancy; other fine visual details are not treated as verified.
- A future browser on a trusted network may be able to re-open the URLs. That would still not grant a reuse licence.

### Permission needed

Before any supplier image can appear in a demonstration, obtain written permission or a licence that covers:

1. reproduction and display on a private hosted preview;
2. resizing, cropping and background removal;
3. derivative compositing and animation;
4. duration and territory;
5. credit requirements;
6. revocation and takedown terms.

If permission is not available, use **neutral placeholders** clearly labelled “product image pending authorization”, not generated counterfeit packaging.

## 3. Packaging observations and colour evidence

The packaging itself was not available for inspection. Two evidence layers exist:

### 3.1 Prior observations supplied in the D01 brief

| Product | Observation | Status |
|---|---|---|
| P001 | 50 g white tube with purple-magenta graphics | Requester-supplied; not re-inspected on 2026-12-08 |
| P002 | 50 g white tube with pink butterfly graphics | Same |
| P003 | 50 g white tube with cyan-blue graphics; photograph identifies the product as **Anti Acne Gel** | Same; central to the cream/gel conflict |
| P004 | 50 g white tube with dark purple dotted graphics | Same |
| P005 | No packaging appearance supplied in the brief | Unknown; colour fields say black, but there is no visual confirmation |

These observations support a white-tube family with a different saturated graphic per product. They do not establish label copy, print finish, material, cap type, dimensions, barcode, batch panel or manufacturer details.

### 3.2 Seller specification fields

| Listing | Field(s) | Value | Interpretation |
|---|---|---|---|
| P001 | Colour code | White | May describe product or pack; meaning not specified |
| P002 | Colour | Not provided | Unknown |
| P003 | Colour code | Black | Conflicts with the observed white/cyan tube; field meaning unreliable |
| P004 | Colour, Colour code | White, White | May describe product or pack; meaning not specified |
| P005 | Colour, Colour code | Black, Black | May describe the shampoo pack; not visually verified |

Packaging field for all five: “carton boxes”. No jar, tube, bottle, label, carton, cap, seal or dieline was inspected in D01. Do not describe the pack as glass, recyclable, minimalist, botanical or luxury.

The creative direction uses the **prior tube observations** (white stock with purple-magenta, pink, cyan-blue and dark-purple graphics) as its primary colour evidence and treats the seller colour fields as unreliable metadata. It does not present that hypothesis as confirmed packaging design.

## 4. Third-party design-reference screenshots

Reference screenshots are stored under [`review/references/`](../../review/references/README.md). They are low-resolution research excerpts of public web pages, captured on 2026-12-08. They are:

- **not** Daisy Organic assets;
- **not** licensed for reuse, redistribution, advertising or client deliverables;
- retained only for private design comparison;
- replaceable by links and written observations if a rights holder objects.

They must not be copied into `public/`, a production bundle, a pitch deck or an official brand document.

## 5. Repository asset audit

| Location | Contents | Rights / status |
|---|---|---|
| `review/references/*.jpg` | Third-party homepage/PDP screenshots and one TradeIndia listing screenshot | Private research review only; no reuse licence |
| `docs/` | Text and JSON research | Original project documentation |
| `public/research-assets/` | Intentionally absent; ignored by `.gitignore` | No unlicensed assets |
| `review/unlicensed-assets/` | Intentionally absent; ignored by `.gitignore` | No unlicensed assets |

No logo file, font file, icon pack, stock photograph, supplier image, video, 3D model or packaging artwork is present.

## 6. Asset decisions for D02

1. **Preferred:** commission or license replacement packshots and lifestyle photography based on the [photography shot list](photography-shot-list.md).
2. **Second:** obtain written supplier/owner permission for specific existing images, with a defined scope.
3. **Fallback:** use clearly labelled neutral placeholders and typographic compositions that do not counterfeit packaging.
4. **Never:** generate fake Daisy packs, copy a competitor’s product shot, remove watermarks, or use marketplace images because they are “public”.
5. **Always:** keep a licence record with source, date, scope, territory, credit and expiry.
