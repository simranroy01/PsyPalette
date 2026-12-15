"""Extract the client-supplied Canva card faces and a visual pairing proof.

Requires PyMuPDF and Pillow. Run from the repository root:
    python scripts/extract_trauma_flashcards.py references/Trauma-Response-Flashcards.pdf
"""

import argparse
import json
from pathlib import Path

import pymupdf
from PIL import Image, ImageDraw, ImageFont

CATEGORIES = ("fight", "flight", "freeze", "fawn", "flood", "flop")
SCALE = 3.5


def trim_boxes(page):
    """Select the first filled portrait trim in each quadrant of the Canva sheet."""
    slots = {}
    for drawing in page.get_drawings():
        box = drawing["rect"]
        if not drawing["fill"] or not (190 < box.width < 250 and 315 < box.height < 355):
            continue
        position = (box.y0 > page.rect.height / 2, box.x0 > page.rect.width / 2)
        colour = tuple(round(channel * 255) for channel in drawing["fill"])
        slots.setdefault(position, (box, colour))

    if len(slots) != 4 or len({colour for _, colour in slots.values()}) != 4:
        raise ValueError(f"Page {page.number + 1} needs four uniquely coloured trim boxes")
    return [slots[position] for position in sorted(slots)]


def ordered_text(page, trim):
    blocks = sorted(page.get_text("blocks", clip=trim), key=lambda block: (block[1], block[0]))
    text = "\n\n".join(block[4].strip() for block in blocks if block[6] == 0 and block[4].strip())
    if not text:
        raise ValueError(f"No text found inside a card on page {page.number + 1}")
    return text


def extract_face(page, trim, filename, destination):
    # Keep the coloured trim and its rounded corners. A sub-point bleed preserves the outer stroke.
    crop = pymupdf.Rect(trim.x0 - .65, trim.y0 - .65, trim.x1 + .65, trim.y1 + .65)
    raster = page.get_pixmap(matrix=pymupdf.Matrix(SCALE, SCALE), clip=crop, alpha=False)
    image = Image.frombytes("RGB", (raster.width, raster.height), raster.samples)
    image.save(destination / filename, "WEBP", lossless=True, method=6)
    return {"file": filename, "width": image.width, "height": image.height, "text": ordered_text(page, trim)}


def contact_sheet(cards, source, destination):
    tile_width, tile_height, gap = 183, 270, 12
    pair_width = 2 * tile_width + gap
    width = 4 * pair_width + 5 * gap
    row_height = tile_height + 65
    sheet = Image.new("RGB", (width, row_height * len(CATEGORIES) + 48), "#fffdf7")
    draw = ImageDraw.Draw(sheet)
    label = ImageFont.load_default(size=15)
    title = ImageFont.load_default(size=22)
    draw.text((gap, 10), "Trauma Responses - Draft pairing proof", fill="#49463e", font=title)
    for row, category in enumerate(CATEGORIES):
        y = row * row_height + 47
        draw.text((gap, y), f"{category.title()} Response", fill="#49463e", font=title)
        for index, card in enumerate(card for card in cards if card["category"] == category):
            x = gap + index * (pair_width + gap)
            draw.text((x, y + 28), f"{index + 1:02d} - Front", fill="#49463e", font=label)
            draw.text((x + tile_width + gap, y + 28), "Back", fill="#49463e", font=label)
            for side, left in (("front", x), ("back", x + tile_width + gap)):
                with Image.open(source / card[side]["file"]) as image:
                    image.thumbnail((tile_width, tile_height), Image.Resampling.LANCZOS)
                    sheet.paste(image, (left, y + 48))
    destination.parent.mkdir(parents=True, exist_ok=True)
    sheet.save(destination)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("pdf", type=Path)
    parser.add_argument("--output", type=Path, default=Path("content/flashcards/trauma-responses"))
    parser.add_argument("--proof", type=Path, default=Path("out/trauma-review/contact-sheet.png"))
    args = parser.parse_args()
    args.output.mkdir(parents=True, exist_ok=True)
    cards = []
    with pymupdf.open(args.pdf) as document:
        if len(document) != 2 * len(CATEGORIES):
            raise ValueError("Expected 12 pages arranged as six front-and-back spreads")
        for category_index, category in enumerate(CATEGORIES):
            front, back = document[category_index * 2], document[category_index * 2 + 1]
            back_by_colour = {colour: box for box, colour in trim_boxes(back)}
            for slot, (box, colour) in enumerate(trim_boxes(front), 1):
                card_id = f"{category}-{slot:02d}"
                if colour not in back_by_colour:
                    raise ValueError(f"{card_id}: front trim colour missing on the back")
                front_face = extract_face(front, box, f"{card_id}-front.webp", args.output)
                back_face = extract_face(back, back_by_colour[colour], f"{card_id}-back.webp", args.output)
                if not front_face["text"].casefold().startswith(category):
                    raise ValueError(f"{card_id}: unexpected front heading")
                cards.append({"id": card_id, "category": category, "front": front_face, "back": back_face})
    (args.output / "manifest.json").write_text(
        json.dumps(cards, ensure_ascii=False, indent=2) + "\n", encoding="utf-8",
    )
    contact_sheet(cards, args.output, args.proof)
    print(f"Extracted {len(cards)} pairs ({len(cards) * 2} faces). Proof: {args.proof}")


if __name__ == "__main__":
    main()
