#!/usr/bin/env python3
"""
Non-destructive V6 transparent product cutout generator.
Uses macOS Vision (VNGenerateForegroundInstanceMaskRequest) via Swift to isolate
each product cleanly from owner-supplied studio originals without altering labels,
logos, or proportions, then normalizes them to crisp 720x900 RGBA WebP cutouts.
"""

from __future__ import annotations

import subprocess
import tempfile
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
ORIGINALS = ROOT / "public/assets/products/originals"
PRODUCTS_DIR = ROOT / "public/assets/products"

SWIFT_CODE = r"""
import Foundation
import Vision
import AppKit
import CoreImage

let args = CommandLine.arguments
guard args.count >= 3 else {
    fputs("Usage: swift cutout.swift <input> <output>\n", stderr)
    exit(1)
}

let inputURL = URL(fileURLWithPath: args[1])
let outputURL = URL(fileURLWithPath: args[2])

guard let ciImage = CIImage(contentsOf: inputURL) else {
    fputs("Failed to load image\n", stderr)
    exit(1)
}

let request = VNGenerateForegroundInstanceMaskRequest()
let handler = VNImageRequestHandler(ciImage: ciImage, options: [:])
try handler.perform([request])

guard let result = request.results?.first else {
    fputs("No foreground mask result\n", stderr)
    exit(1)
}

let maskPixelBuffer = try result.generateScaledMaskForImage(forInstances: result.allInstances, from: handler)
let maskCI = CIImage(cvPixelBuffer: maskPixelBuffer)

let clearBG = CIImage.empty().cropped(to: ciImage.extent)
let blendFilter = CIFilter(name: "CIBlendWithMask")!
blendFilter.setValue(ciImage, forKey: kCIInputImageKey)
blendFilter.setValue(clearBG, forKey: kCIInputBackgroundImageKey)
blendFilter.setValue(maskCI, forKey: kCIInputMaskImageKey)

guard let outputCI = blendFilter.outputImage else {
    fputs("Blend failed\n", stderr)
    exit(1)
}

let context = CIContext()
guard let cgImage = context.createCGImage(outputCI, from: ciImage.extent) else {
    fputs("CGImage failed\n", stderr)
    exit(1)
}

let rep = NSBitmapImageRep(cgImage: cgImage)
guard let pngData = rep.representation(using: .png, properties: [:]) else {
    fputs("PNG encode failed\n", stderr)
    exit(1)
}

try pngData.write(to: outputURL)
"""


def fit_transparent_rgba(im: Image.Image, target_w: int = 720, target_h: int = 900, fill_height_ratio: float = 0.84) -> Image.Image:
    im = im.convert("RGBA")
    alpha = im.getchannel("A")
    # Clean near-zero alpha fringe
    cleaned_alpha = alpha.point(lambda a: 0 if a < 14 else a)
    im.putalpha(cleaned_alpha)
    bbox = cleaned_alpha.getbbox()
    if not bbox:
        raise RuntimeError("Extracted cutout has empty alpha channel")

    cropped = im.crop(bbox)
    cw, ch = cropped.size
    scale = min((target_w * 0.84) / cw, (target_h * fill_height_ratio) / ch)
    nw, nh = max(1, int(round(cw * scale))), max(1, int(round(ch * scale)))
    resized = cropped.resize((nw, nh), Image.Resampling.LANCZOS)

    canvas = Image.new("RGBA", (target_w, target_h), (0, 0, 0, 0))
    # Align bottom baseline consistently at ~92% height so all 5 vessels sit harmoniously on pedestals
    baseline_y = int(target_h * 0.92)
    paste_x = (target_w - nw) // 2
    paste_y = max(int(target_h * 0.04), baseline_y - nh)
    canvas.paste(resized, (paste_x, paste_y), resized)
    return canvas


def main() -> None:
    with tempfile.TemporaryDirectory() as tmpdir:
        tmp = Path(tmpdir)
        swift_path = tmp / "cutout.swift"
        swift_path.write_text(SWIFT_CODE)

        # Prepare pre-cropped P004 patch from image2.png (clean cylinder bounds)
        face_lineup = Image.open(ORIGINALS / "image2.png").convert("RGB")
        p004_patch = tmp / "p004_patch.png"
        face_lineup.crop((1060, 560, 1420, 1360)).save(p004_patch)

        jobs = [
            ("p001", ORIGINALS / "image6.png", 0.82),
            ("p002", ORIGINALS / "image8.png", 0.82),
            ("p003", ORIGINALS / "11.png", 0.82),
            ("p004", p004_patch, 0.80),
            ("p005", ORIGINALS / "22.png", 0.88),
        ]

        for sku, src_path, height_ratio in jobs:
            raw_out = tmp / f"{sku}_raw.png"
            subprocess.run(["swift", str(swift_path), str(src_path), str(raw_out)], check=True)
            im = Image.open(raw_out)
            normalized = fit_transparent_rgba(im, 720, 900, fill_height_ratio=height_ratio)
            out_webp = PRODUCTS_DIR / sku / "cutout-v6.webp"
            out_webp.parent.mkdir(parents=True, exist_ok=True)
            normalized.save(out_webp, "WEBP", quality=92, lossless=False, method=6)
            print(f"WROTE {out_webp.relative_to(ROOT)} ({normalized.size[0]}x{normalized.size[1]}, {normalized.mode})")


if __name__ == "__main__":
    main()
