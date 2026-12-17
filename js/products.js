// Demo catalogue — all products are fictional, in the style of a Pakistani fashion house.
const SWATCHES = {
  maroon:  ["#7a1f24", "#b31f1f", "#2a1a1c"],
  teal:    ["#134e4a", "#2dd4bf", "#0f3d3a"],
  black:   ["#111111", "#3a3a3a", "#000000"],
  green:   ["#1f5130", "#7fb069", "#123524"],
  pink:    ["#e8b4b4", "#d47fa6", "#f4ede4"],
  beige:   ["#d9c8b4", "#a98f71", "#f4ede4"],
  blue:    ["#1e3a5f", "#5b8bb2", "#0f2438"],
  gold:    ["#b8860b", "#e6c66e", "#5c430a"],
  violet:  ["#5b2a86", "#a07cc7", "#33184d"]
};

// Deterministic SVG "fabric swatch" placeholder per product (no external images).
function swatchSVG(key, label) {
  const c = SWATCHES[key] || SWATCHES.beige;
  const id = "p" + Math.abs([...label].reduce((a, ch) => a * 31 + ch.charCodeAt(0) | 0, 7));
  return `<svg viewBox="0 0 300 400" role="img" aria-label="${label} — fabric swatch placeholder">
    <defs><pattern id="${id}" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(-30)">
      <rect width="40" height="40" fill="${c[0]}"/>
      <circle cx="10" cy="10" r="5" fill="${c[1]}"/>
      <rect y="30" width="40" height="6" fill="${c[2]}"/>
    </pattern></defs>
    <rect width="300" height="400" fill="url(#${id})"/>
    <rect x="0" y="330" width="300" height="70" fill="rgba(0,0,0,0.35)"/>
  </svg>`;
}

const PRODUCTS = [
  { id: 1,  name: "Blue Printed Khaddar Slub Co-Ord Set",        style: "JST-W-26-2503", cat: "woman",   price: 6490,  sale: 4543,  badge: "New In", swatch: "blue" },
  { id: 2,  name: "Teal Embroidered Khaddar Stitched 3Pc",       style: "JLS-W-26-855",  cat: "woman",   price: 15990, sale: 11193, badge: "New In", swatch: "teal" },
  { id: 3,  name: "Green Embroidered Dobby Stitched 3Pc",        style: "JLS-W-26-897",  cat: "woman",   price: 28990, sale: 20293, badge: "-30%",   swatch: "green" },
  { id: 4,  name: "Light Pink Printed Khaddar Stitched 3Pc",     style: "JLS-W-26-965",  cat: "woman",   price: 9490,  sale: 6643,  badge: "New In", swatch: "pink" },
  { id: 5,  name: "Black Embroidered Karandi Jacquard 3Pc",      style: "JLS-W-26-917",  cat: "woman",   price: 16990, sale: 11893, badge: "Luxe",   swatch: "maroon" },
  { id: 6,  name: "Blue Dobby Embroidered Kurta",                style: "JJLK-S-26-657", cat: "man",     price: 5490,  sale: 2745,  badge: "-50%",   swatch: "blue" },
  { id: 7,  name: "Multicolor Lawn Printed Kurta",               style: "JJLK-S-25-412", cat: "man",     price: 2690,  sale: 1614,  badge: "-40%",   swatch: "violet" },
  { id: 8,  name: "Turquoise Lawn Embroidered Kurta",            style: "JSS-S-26-694",  cat: "man",     price: 5990,  sale: 4193,  badge: "-30%",   swatch: "teal" },
  { id: 9,  name: "Pink Silk Embroidered Kurta",                 style: "JJLK-W-25-228", cat: "man",     price: 8990,  sale: 4495,  badge: "-50%",   swatch: "pink" },
  { id: 10, name: "Beige Lawn Digital Printed Kurta",            style: "JJLK-S-25-482", cat: "man",     price: 3890,  sale: 1945,  badge: "-50%",   swatch: "beige" },
  { id: 11, name: "Janan Gold — Eau de Parfum 100ml",            style: "FRG-JG-100",    cat: "fragrance", price: 8950, sale: 7160, badge: "Bestseller", swatch: "gold" },
  { id: 12, name: "Oud-al-Junaid — Attar 12ml",                  style: "FRG-OAJ-12",    cat: "fragrance", price: 6450, sale: 5160, badge: "New In", swatch: "black" },
  { id: 13, name: "Musky Rose — Body Mist 200ml",                style: "FRG-MR-200",    cat: "fragrance", price: 3200, sale: 2560, badge: "-20%",   swatch: "pink" },
  { id: 14, name: "Volume Act Mascara",                          style: "BTY-VA-01",     cat: "beauty",  price: 2450,  sale: 1960,  badge: "New In", swatch: "black" },
  { id: 15, name: "Velvet Matte Lipstick — Maroon No.7",         style: "BTY-VM-07",     cat: "beauty",  price: 1950,  sale: 1560,  badge: "-20%",   swatch: "maroon" },
  { id: 16, name: "Teens Khaddar Kurta — Winter '26",            style: "TEN-KH-26",     cat: "teens",   price: 3490,  sale: 2443,  badge: "New In", swatch: "green" }
];

const CATEGORIES = [
  { name: "Unstitched",        swatch: "maroon" },
  { name: "Ready to Wear",     swatch: "teal" },
  { name: "Fragrances",        swatch: "gold" },
  { name: "Cosmetics",         swatch: "pink" },
  { name: "Skincare",          swatch: "beige" },
  { name: "Accessories",       swatch: "black" }
];