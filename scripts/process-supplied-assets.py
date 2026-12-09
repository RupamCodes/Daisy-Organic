#!/usr/bin/env python3
"""
Non-destructive organizer and web optimizer for `/public/assets/products/originals/`.
Preserves every file in `originals/` completely unchanged while creating clean,
watermark-trimmed, properly categorized WebP derivatives for the Daisy Organic storefront.
"""

from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
ORIGINALS = ROOT / "public/assets/products/originals"
ASSETS = ROOT / "public/assets"

SOURCES = {
    "hero_lineup": ORIGINALS / "image4.png",
    "face_care_lineup": ORIGINALS / "image2.png",
    "hair_care_duo": ORIGINALS / "image3.png",
    "editorial_showcase": ORIGINALS / "image5.png",
    "p001_genuine": ORIGINALS / "59-NDMuk5Obo9_L_zp5fv_VM2SmOJl89pETPLW_KittesYQ4PPlRxSeb9FvmYiMfoNea_llKtOCVOfDCYPo-RBNOmnhiDBAvQeOtuYXBxkzWpgnRa7e-VixVmIBfwDT8ERgddBwmj8Iikxphv8WENrOkn0MYBdb0uXwwg_L6C7LB1Sqvy2fqh8Dgc0RorPeX.jpeg",
    "p001_studio_white": ORIGINALS / "image6.png",
    "p001_studio_scene": ORIGINALS / "image7.png",
    "p002_genuine": ORIGINALS / "TfcLOhB8DatOVfnJHvlL3Y7fSZe_jyr5RozAsFtP6Si-fFYNDvbtiqgyPUeKupQLUDI70qF_MBdFfSmBlqVkIXpv4CV0inxNAOqRStkHL5pqsm3rq1NtqmSmqQzh_ficbfZSeK4DxCXgbweLg-zYJBnR0SPyLkbvVVverouiwfkwuHt9jhrMOFoWI6Y2Igo1.jpeg",
    "p002_studio_white": ORIGINALS / "image8.png",
    "p002_studio_scene": ORIGINALS / "image9.png",
    "p003_studio_scene": ORIGINALS / "11.png",
    "p005_studio_white": ORIGINALS / "22.png",
    "concept_face_wash": ORIGINALS / "33.png",
    "concept_moisturizer": ORIGINALS / "44.png",
    "concept_sun_care": ORIGINALS / "55.png",
}


def trim_watermark(im: Image.Image, trim_bottom_pct: float = 0.055, trim_right_pct: float = 0.052) -> Image.Image:
    w, h = im.size
    return im.crop((0, 0, int(w * (1.0 - trim_right_pct)), int(h * (1.0 - trim_bottom_pct))))


def fit_cover(im: Image.Image, target_w: int, target_h: int, anchor_x: float = 0.5, anchor_y: float = 0.5) -> Image.Image:
    w, h = im.size
    target_ratio = target_w / target_h
    src_ratio = w / h
    if src_ratio > target_ratio:
        new_w = int(h * target_ratio)
        left = int((w - new_w) * anchor_x)
        crop = im.crop((left, 0, left + new_w, h))
    else:
        new_h = int(w / target_ratio)
        top = int((h - new_h) * anchor_y)
        crop = im.crop((0, top, w, top + new_h))
    return crop.resize((target_w, target_h), Image.Resampling.LANCZOS)


def fit_contain_card(im: Image.Image, target_w: int = 960, target_h: int = 1200, bg=(255, 255, 255), pad: float = 0.90) -> Image.Image:
    im = im.convert("RGB")
    bw, bh = im.size
    scale = min((target_w * pad) / bw, (target_h * pad) / bh)
    nw, nh = max(1, int(bw * scale)), max(1, int(bh * scale))
    resized = im.resize((nw, nh), Image.Resampling.LANCZOS)
    canvas = Image.new("RGB", (target_w, target_h), bg)
    canvas.paste(resized, ((target_w - nw) // 2, (target_h - nh) // 2))
    return canvas


def save_webp(im: Image.Image, out_path: Path, quality: int = 90) -> None:
    out_path.parent.mkdir(parents=True, exist_ok=True)
    im.save(out_path, "WEBP", quality=quality, method=6)
    print(f"WROTE {out_path.relative_to(ROOT)} ({im.size[0]}x{im.size[1]}, {im.mode})")


def main() -> None:
    for key, src in SOURCES.items():
        if not src.exists():
            raise FileNotFoundError(f"Missing expected source file: {src}")

    # 1. Hero desktop & mobile (image4.png)
    hero_src = trim_watermark(Image.open(SOURCES["hero_lineup"]).convert("RGB"))
    save_webp(fit_cover(hero_src, 1920, 1080, 0.5, 0.5), ASSETS / "hero/hero-v5-desktop.webp", quality=90)
    hw, hh = hero_src.size
    hero_group = hero_src.crop((int(hw * 0.44), int(hh * 0.06), hw, int(hh * 0.98)))
    save_webp(fit_cover(hero_group, 960, 860, 0.5, 0.48), ASSETS / "hero/hero-v5-mobile.webp", quality=88)

    # 2. Collection banners (Face Care from image2.png, Hair Care duo from image3.png)
    face_src = trim_watermark(Image.open(SOURCES["face_care_lineup"]).convert("RGB"))
    save_webp(fit_cover(face_src, 1600, 960, 0.48, 0.5), ASSETS / "collections/face-care-v5-desktop.webp", quality=90)
    fw, fh = face_src.size
    face_mobile_crop = face_src.crop((int(fw * 0.02), int(fh * 0.16), int(fw * 0.88), fh))
    save_webp(fit_cover(face_mobile_crop, 1000, 760, 0.12, 0.5), ASSETS / "collections/face-care-v5-mobile.webp", quality=88)

    hair_src = trim_watermark(Image.open(SOURCES["hair_care_duo"]).convert("RGB"))
    save_webp(fit_cover(hair_src, 1600, 960, 0.5, 0.5), ASSETS / "collections/hair-care-v5-desktop.webp", quality=90)
    save_webp(fit_cover(hair_src, 960, 820, 0.5, 0.5), ASSETS / "collections/hair-care-v5-mobile.webp", quality=88)

    # 3. Animated Showcase & Concept Campaign Images
    ed_src = trim_watermark(Image.open(SOURCES["editorial_showcase"]).convert("RGB"), 0.048, 0.048)
    save_webp(fit_cover(ed_src, 1200, 1500, 0.5, 0.5), ASSETS / "campaigns/editorial-v5.webp", quality=90)

    for slug, out_name in [
        ("concept_face_wash", "concept-face-wash.webp"),
        ("concept_moisturizer", "concept-moisturizer.webp"),
        ("concept_sun_care", "concept-sun-care.webp"),
    ]:
        im = trim_watermark(Image.open(SOURCES[slug]).convert("RGB"), 0.048, 0.048)
        save_webp(fit_cover(im, 960, 1200, 0.5, 0.45), ASSETS / f"campaigns/{out_name}", quality=88)

    # 4. P001 Anti Pimple Cream (genuine jpeg + clean studio white packshot + studio arch scene)
    p001_raw = Image.open(SOURCES["p001_genuine"]).convert("RGB")
    save_webp(fit_contain_card(p001_raw, 960, 1200, bg=(255, 255, 255), pad=0.88), ASSETS / "products/p001/authentic-supplier.webp", quality=95)
    p001_scene = trim_watermark(Image.open(SOURCES["p001_studio_scene"]).convert("RGB"), 0.048, 0.048)
    save_webp(fit_cover(p001_scene, 960, 1200, 0.5, 0.45), ASSETS / "products/p001/studio-v5.webp", quality=90)
    p001_white = trim_watermark(Image.open(SOURCES["p001_studio_white"]).convert("RGB"), 0.048, 0.048)
    save_webp(fit_cover(p001_white, 960, 1200, 0.5, 0.48), ASSETS / "products/p001/pack-v5.webp", quality=90)
    save_webp(fit_cover(p001_scene, 360, 450, 0.5, 0.45), ASSETS / "products/p001/thumb-v5.webp", quality=88)
    save_webp(fit_cover(p001_scene, 1344, 840, 0.5, 0.48), ASSETS / "products/p001/campaign-v5.webp", quality=88)

    # 5. P002 De Pigmentation Cream (genuine jpeg + clean studio white packshot + blush arch scene)
    p002_raw = Image.open(SOURCES["p002_genuine"]).convert("RGB")
    save_webp(fit_contain_card(p002_raw, 960, 1200, bg=(255, 255, 255), pad=0.88), ASSETS / "products/p002/authentic-supplier.webp", quality=95)
    p002_scene = trim_watermark(Image.open(SOURCES["p002_studio_scene"]).convert("RGB"), 0.048, 0.048)
    save_webp(fit_cover(p002_scene, 960, 1200, 0.5, 0.45), ASSETS / "products/p002/studio-v5.webp", quality=90)
    p002_white = trim_watermark(Image.open(SOURCES["p002_studio_white"]).convert("RGB"), 0.048, 0.048)
    save_webp(fit_cover(p002_white, 960, 1200, 0.5, 0.48), ASSETS / "products/p002/pack-v5.webp", quality=90)
    save_webp(fit_cover(p002_scene, 360, 450, 0.5, 0.45), ASSETS / "products/p002/thumb-v5.webp", quality=88)
    save_webp(fit_cover(p002_scene, 1344, 840, 0.5, 0.48), ASSETS / "products/p002/campaign-v5.webp", quality=88)

    # 6. P003 Anti Acne Gel (studio aqua plinth + crisp zoomed pack detail)
    p003_scene = trim_watermark(Image.open(SOURCES["p003_studio_scene"]).convert("RGB"), 0.048, 0.048)
    save_webp(fit_cover(p003_scene, 960, 1200, 0.5, 0.45), ASSETS / "products/p003/studio-v5.webp", quality=90)
    p3w, p3h = p003_scene.size
    p003_detail = p003_scene.crop((int(p3w * 0.24), int(p3h * 0.16), int(p3w * 0.76), int(p3h * 0.84)))
    save_webp(fit_cover(p003_detail, 960, 1200, 0.5, 0.5), ASSETS / "products/p003/detail-v5.webp", quality=88)
    save_webp(fit_cover(p003_scene, 360, 450, 0.5, 0.45), ASSETS / "products/p003/thumb-v5.webp", quality=88)
    save_webp(fit_cover(p003_scene, 1344, 840, 0.5, 0.52), ASSETS / "products/p003/campaign-v5.webp", quality=88)

    # 7. P004 Spot Reducer Lotion (clean cylinder extraction centered on pastel studio podium, zero neighbor overlap)
    p004_full = Image.open(SOURCES["face_care_lineup"]).convert("RGB")
    bottle_patch = p004_full.crop((1060, 560, 1420, 1360))
    # Measured cylinder bounds inside patch: x=69..255, y=27..785
    mask = Image.new("L", bottle_patch.size, 0)
    mdraw = ImageDraw.Draw(mask)
    mdraw.rounded_rectangle((70, 27, 254, 785), radius=12, fill=255)
    mask = mask.filter(ImageFilter.GaussianBlur(1.2))
    rgba_bottle = bottle_patch.convert("RGBA")
    rgba_bottle.putalpha(mask)
    # Trim tightly to cylinder bbox and composite onto clean pastel Butter-Cream studio plinth
    bottle_tight = rgba_bottle.crop((67, 24, 257, 789))
    canvas_w, canvas_h = 960, 1200
    studio_bg = Image.new("RGB", (canvas_w, canvas_h), (249, 244, 232))
    bg_draw = ImageDraw.Draw(studio_bg)
    # Subtle soft floor horizon & blush-butter studio warmth matching P001-P003 scenes
    bg_draw.rectangle((0, int(canvas_h * 0.72), canvas_w, canvas_h), fill=(241, 232, 224))
    studio_rgba = studio_bg.convert("RGBA")
    # Scale bottle harmoniously (~78% frame height) with generous breathing margin
    bw, bh = bottle_tight.size
    scale = (canvas_h * 0.78) / bh
    nw, nh = int(bw * scale), int(bh * scale)
    bottle_scaled = bottle_tight.resize((nw, nh), Image.Resampling.LANCZOS)
    bx = (canvas_w - nw) // 2
    by = int((canvas_h - nh) * 0.48)
    # Soft studio contact shadow underneath bottle base
    shadow_layer = Image.new("RGBA", (canvas_w, canvas_h), (0, 0, 0, 0))
    sdraw = ImageDraw.Draw(shadow_layer)
    sdraw.ellipse((bx - 22, by + nh - 16, bx + nw + 22, by + nh + 22), fill=(89, 55, 107, 42))
    shadow_layer = shadow_layer.filter(ImageFilter.GaussianBlur(14))
    studio_rgba = Image.alpha_composite(studio_rgba, shadow_layer)
    studio_rgba.paste(bottle_scaled, (bx, by), bottle_scaled)
    p004_final = studio_rgba.convert("RGB")
    save_webp(p004_final, ASSETS / "products/p004/studio-v5.webp", quality=92)
    save_webp(p004_final.resize((360, 450), Image.Resampling.LANCZOS), ASSETS / "products/p004/thumb-v5.webp", quality=88)
    save_webp(fit_cover(face_src, 1344, 840, 0.45, 0.55), ASSETS / "products/p004/campaign-v5.webp", quality=88)

    # 8. P005 Hair Fall Resistance Shampoo (full bottle & pump silhouette seamlessly framed by edge-sampled lighting)
    p005_white = trim_watermark(Image.open(SOURCES["p005_studio_white"]).convert("RGB"), 0.048, 0.048)
    bw5, bh5 = p005_white.size
    pad_top = int(bh5 * 0.06)
    pad_bot = int(bh5 * 0.04)
    pad_side = int(bw5 * 0.05)
    canvas5 = Image.new("RGB", (bw5 + pad_side * 2, bh5 + pad_top + pad_bot))
    # Smoothly extend top, bottom, left, right edge studio gradients with zero hard seam
    top_strip = p005_white.crop((0, 0, bw5, 4)).resize((bw5 + pad_side * 2, pad_top), Image.Resampling.BILINEAR)
    bot_strip = p005_white.crop((0, bh5 - 4, bw5, bh5)).resize((bw5 + pad_side * 2, pad_bot), Image.Resampling.BILINEAR)
    left_strip = p005_white.crop((0, 0, 4, bh5)).resize((pad_side, bh5), Image.Resampling.BILINEAR)
    right_strip = p005_white.crop((bw5 - 4, 0, bw5, bh5)).resize((pad_side, bh5), Image.Resampling.BILINEAR)
    canvas5.paste(top_strip, (0, 0))
    canvas5.paste(bot_strip, (0, pad_top + bh5))
    canvas5.paste(left_strip, (0, pad_top))
    canvas5.paste(right_strip, (pad_side + bw5, pad_top))
    canvas5.paste(p005_white, (pad_side, pad_top))
    p005_card = fit_cover(canvas5, 960, 1200, 0.5, 0.5)
    save_webp(p005_card, ASSETS / "products/p005/studio-v5.webp", quality=92)
    save_webp(p005_card.resize((360, 450), Image.Resampling.LANCZOS), ASSETS / "products/p005/thumb-v5.webp", quality=88)
    save_webp(fit_cover(hair_src, 1344, 840, 0.5, 0.5), ASSETS / "products/p005/campaign-v5.webp", quality=88)


if __name__ == "__main__":
    main()
