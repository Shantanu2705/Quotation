// Shared luxury gold peacock-feather & filigree SVG artwork for A4 (794x1123) PDFs.

export const LUXURY_PALETTE = {
  paperBg: "#FCF8F0",
  paperTint: "#FAF3E4",
  navy: "#0F2952",
  navyLight: "#1D3B6B",
  gold: "#B68D40",
  goldStroke: "#C8A464",
  goldLight: "#DFCCA4",
  goldText: "#9E772E",
  headerGoldText: "#F5E4C3",
  emeraldDark: "#065F46",
  emeraldText: "#064E3B",
  emeraldBg: "#ECFDF5",
  emeraldBorder: "#A7F3D0",
  redDark: "#991B1B",
  redText: "#7F1D1D",
  redBg: "#FEF2F2",
  redBorder: "#FECACA",
};

/**
 * Generates the raw SVG markup for the digital-marketing social watermark & flowing gold-wave
 * stationery frame (transparent background for seamless single- and multi-page PDF rendering).
 */
export function getLuxuryFrameSvgString(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 794 1123" width="794" height="1123" fill="none">
  <defs>
    <radialGradient id="warmGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#E7CFA8" stop-opacity="0.34" />
      <stop offset="65%" stop-color="#F2E2C7" stop-opacity="0.12" />
      <stop offset="100%" stop-color="#FCF8F0" stop-opacity="0" />
    </radialGradient>
  </defs>

  <!-- Soft Warm Cream Corner Glows -->
  <circle cx="670" cy="110" r="240" fill="url(#warmGlow)" />
  <circle cx="95" cy="960" r="250" fill="url(#warmGlow)" />
  <circle cx="690" cy="1000" r="220" fill="url(#warmGlow)" />

  <!-- Delicate Stationery Border Hairline -->
  <rect x="12" y="12" width="770" height="1099" stroke="#DFCCA4" stroke-width="0.9" stroke-opacity="0.55" />

  <!-- ================= TOP-LEFT FLOWING GOLDEN WAVES ================= -->
  <g stroke="#C5A059" stroke-linecap="round" opacity="0.62">
    <path d="M -10 218 C 75 182, 128 112, 222 86 C 308 62, 355 32, 398 -10" stroke-width="1.25" />
    <path d="M -10 194 C 66 160, 118 96, 206 70 C 286 46, 332 22, 372 -10" stroke-width="1.15" />
    <path d="M -10 170 C 56 138, 108 82, 190 56 C 264 32, 308 14, 344 -10" stroke-width="1.05" />
    <path d="M -10 144 C 46 116, 98 66, 174 42 C 242 20, 282 6, 314 -10" stroke-width="0.95" />
    <path d="M -10 116 C 36 92, 86 50, 156 26 C 216 6, 254 -4, 282 -10" stroke-width="0.9" />
    <path d="M -10 86 C 28 66, 72 34, 134 12 C 182 -4, 218 -8, 246 -10" stroke-width="0.85" />
    <path d="M -10 54 C 20 38, 56 18, 104 2" stroke-width="0.8" />
  </g>

  <!-- ================= BOTTOM-LEFT FLOWING GOLDEN WAVES ================= -->
  <g stroke="#C5A059" stroke-linecap="round" opacity="0.58">
    <path d="M -10 936 C 46 984, 96 1054, 148 1132" stroke-width="1.2" />
    <path d="M -10 960 C 40 1004, 84 1066, 128 1132" stroke-width="1.1" />
    <path d="M -10 986 C 34 1024, 72 1078, 108 1132" stroke-width="1.0" />
    <path d="M -10 1014 C 28 1046, 58 1090, 88 1132" stroke-width="0.95" />
    <path d="M -10 1044 C 20 1068, 44 1102, 66 1132" stroke-width="0.85" />
    <path d="M -10 1076 C 12 1094, 30 1114, 44 1132" stroke-width="0.8" />
  </g>

  <!-- ================= BOTTOM-RIGHT FLOWING GOLDEN WAVES ================= -->
  <g stroke="#C5A059" stroke-linecap="round" opacity="0.62">
    <path d="M 392 1132 C 446 1072, 534 1034, 624 1028 C 708 1022, 756 978, 804 926" stroke-width="1.25" />
    <path d="M 424 1132 C 474 1080, 554 1046, 638 1040 C 716 1034, 762 994, 804 948" stroke-width="1.15" />
    <path d="M 458 1132 C 504 1088, 576 1058, 654 1052 C 724 1046, 768 1012, 804 972" stroke-width="1.05" />
    <path d="M 494 1132 C 536 1096, 600 1070, 670 1064 C 734 1058, 774 1030, 804 996" stroke-width="0.95" />
    <path d="M 532 1132 C 570 1104, 626 1082, 688 1078 C 744 1074, 780 1048, 804 1022" stroke-width="0.9" />
    <path d="M 574 1132 C 608 1112, 654 1096, 708 1092 C 756 1088, 786 1068, 804 1048" stroke-width="0.85" />
    <path d="M 622 1132 C 652 1118, 692 1108, 738 1106 C 770 1104, 790 1090, 804 1076" stroke-width="0.8" />
  </g>

  <!-- ================= DIGITAL MARKETING SOCIAL WATERMARK ICONS ================= -->
  <!-- Top-Right Facebook Badge -->
  <g transform="translate(696, 84)" opacity="0.16">
    <circle cx="0" cy="0" r="46" fill="#475569" />
    <path d="M 15 -26 L 6 -26 C -6 -26 -11 -18 -11 -8 L -11 2 L -20 2 L -20 14 L -11 14 L -11 46 L 3 46 L 3 14 L 14 14 L 16 2 L 3 2 L 3 -7 C 3 -11 5 -14 10 -14 L 15 -14 Z" fill="#FCF8F0" />
  </g>

  <!-- Upper-Left Instagram Outline -->
  <g transform="translate(46, 246) rotate(-7)" stroke="#B68D40" opacity="0.21">
    <rect x="0" y="0" width="76" height="76" rx="20" stroke-width="6" />
    <circle cx="38" cy="38" r="18" stroke-width="6" />
    <circle cx="58" cy="18" r="4" fill="#B68D40" stroke="none" />
  </g>

  <!-- Upper-Right WhatsApp Outline -->
  <g transform="translate(662, 246) rotate(8)" opacity="0.21">
    <path d="M 38 2 C 18.1 2 2 18.1 2 38 C 2 44.8 3.9 51.2 7.2 56.6 L 2 74 L 20 68.9 C 25.2 71.9 31.4 73.6 38 73.6 C 57.9 73.6 74 57.5 74 37.6 C 74 17.7 57.9 2 38 2 Z" stroke="#B68D40" stroke-width="6" stroke-linejoin="round" />
    <path d="M 27 23 C 25.8 23 24.1 23.4 22.8 24.8 C 21.3 26.4 18.5 29 18.5 34.4 C 18.5 39.8 22.4 45 23 45.8 C 23.6 46.6 30.8 57.8 42.1 62.2 C 51.4 65.8 53.3 65.1 55.3 64.9 C 57.3 64.7 61.8 62.2 62.7 59.6 C 63.6 57 63.6 54.8 63.3 54.3 C 63 53.8 62.2 53.5 60.9 52.9 C 59.6 52.3 53.3 49.2 52.1 48.7 C 50.9 48.3 50.1 48.1 49.2 49.4 C 48.3 50.7 45.8 53.6 45 54.5 C 44.2 55.4 43.4 55.5 42.1 54.9 C 40.8 54.3 36.6 52.9 31.7 48.5 C 27.9 45.1 25.3 40.9 24.5 39.6 C 23.7 38.3 24.4 37.6 25.1 36.9 C 25.7 36.3 26.4 35.4 27.1 34.6 C 27.8 33.8 28 33.2 28.4 32.3 C 28.8 31.4 28.6 30.6 28.3 30 C 28 29.4 25.5 23 27 23 Z" fill="#B68D40" />
  </g>

  <!-- Mid-Right Edge 'f' Icon -->
  <g transform="translate(744, 420)" opacity="0.14">
    <path d="M 18 -36 L 6 -36 C -9 -36 -16 -26 -16 -12 L -16 0 L -28 0 L -28 16 L -16 16 L -16 56 L 2 56 L 2 16 L 16 16 L 19 0 L 2 0 L 2 -11 C 2 -17 5 -20 11 -20 L 18 -20 Z" fill="#475569" />
  </g>

  <!-- Lower-Left WhatsApp Outline -->
  <g transform="translate(42, 796) rotate(-10)" opacity="0.19">
    <path d="M 38 2 C 18.1 2 2 18.1 2 38 C 2 44.8 3.9 51.2 7.2 56.6 L 2 74 L 20 68.9 C 25.2 71.9 31.4 73.6 38 73.6 C 57.9 73.6 74 57.5 74 37.6 C 74 17.7 57.9 2 38 2 Z" stroke="#B68D40" stroke-width="6" stroke-linejoin="round" />
    <path d="M 27 23 C 25.8 23 24.1 23.4 22.8 24.8 C 21.3 26.4 18.5 29 18.5 34.4 C 18.5 39.8 22.4 45 23 45.8 C 23.6 46.6 30.8 57.8 42.1 62.2 C 51.4 65.8 53.3 65.1 55.3 64.9 C 57.3 64.7 61.8 62.2 62.7 59.6 C 63.6 57 63.6 54.8 63.3 54.3 C 63 53.8 62.2 53.5 60.9 52.9 C 59.6 52.3 53.3 49.2 52.1 48.7 C 50.9 48.3 50.1 48.1 49.2 49.4 C 48.3 50.7 45.8 53.6 45 54.5 C 44.2 55.4 43.4 55.5 42.1 54.9 C 40.8 54.3 36.6 52.9 31.7 48.5 C 27.9 45.1 25.3 40.9 24.5 39.6 C 23.7 38.3 24.4 37.6 25.1 36.9 C 25.7 36.3 26.4 35.4 27.1 34.6 C 27.8 33.8 28 33.2 28.4 32.3 C 28.8 31.4 28.6 30.6 28.3 30 C 28 29.4 25.5 23 27 23 Z" fill="#B68D40" />
  </g>

  <!-- Lower-Right X Logo Outline -->
  <g transform="translate(672, 836) rotate(-7)" stroke="#B68D40" stroke-width="3.2" stroke-linejoin="round" opacity="0.20">
    <path d="M 4 4 L 22 4 L 58 58 L 40 58 Z" />
    <path d="M 56 4 L 35 28 M 25 39 L 4 58" />
  </g>

  <!-- Bottom-Left 'f' Icon -->
  <g transform="translate(132, 982)" opacity="0.15">
    <path d="M 16 -32 L 5 -32 C -8 -32 -14 -23 -14 -10 L -14 0 L -25 0 L -25 14 L -14 14 L -14 50 L 2 50 L 2 14 L 14 14 L 17 0 L 2 0 L 2 -10 C 2 -15 4 -18 10 -18 L 16 -18 Z" fill="#475569" />
  </g>

  <!-- Bottom-Center-Left Rounded 't' Icon -->
  <g transform="translate(292, 1020) rotate(-7)" opacity="0.18">
    <path d="M 14 0 C 19 0 23 4 23 9 L 23 16 L 34 16 C 39 16 42 19 42 24 C 42 29 39 32 34 32 L 23 32 L 23 45 C 23 49 26 52 31 52 L 36 52 C 41 52 44 55 44 60 C 44 65 40 68 34 68 L 26 68 C 12 68 5 60 5 46 L 5 9 C 5 4 9 0 14 0 Z" fill="#B68D40" />
  </g>

  <!-- Bottom-Right Rounded 't' Icon -->
  <g transform="translate(642, 986) rotate(-7)" opacity="0.18">
    <path d="M 14 0 C 19 0 23 4 23 9 L 23 16 L 34 16 C 39 16 42 19 42 24 C 42 29 39 32 34 32 L 23 32 L 23 45 C 23 49 26 52 31 52 L 36 52 C 41 52 44 55 44 60 C 44 65 40 68 34 68 L 26 68 C 12 68 5 60 5 46 L 5 9 C 5 4 9 0 14 0 Z" fill="#B68D40" />
  </g>
</svg>`;
}

/**
 * Renders the luxury peacock-feather SVG frame into a crisp PNG data URL so multi-page
 * jsPDF documents (like Quotations) can stamp it cleanly onto every page.
 */
export async function renderLuxuryFrameToPngDataUrl(): Promise<string> {
  const svgString = getLuxuryFrameSvgString();
  const svgBlob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(svgBlob);

  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = (err) => reject(err);
      image.src = url;
    });

    const scale = 2;
    const canvas = document.createElement("canvas");
    canvas.width = 794 * scale;
    canvas.height = 1123 * scale;
    const ctx = canvas.getContext("2d");
    if (!ctx) return "";

    ctx.scale(scale, scale);
    ctx.drawImage(img, 0, 0, 794, 1123);
    return canvas.toDataURL("image/png");
  } finally {
    URL.revokeObjectURL(url);
  }
}

let cachedFramePngPromise: Promise<string> | null = null;
let cachedFramePngSync = "";

export function getCachedLuxuryFramePngSync(): string {
  return cachedFramePngSync;
}

/**
 * Returns a cached 2x PNG data URL of the luxury peacock-feather border artwork.
 */
export function getCachedLuxuryFramePng(): Promise<string> {
  if (typeof window === "undefined") return Promise.resolve("");
  if (cachedFramePngSync) return Promise.resolve(cachedFramePngSync);
  if (!cachedFramePngPromise) {
    cachedFramePngPromise = renderLuxuryFrameToPngDataUrl()
      .then((dataUrl) => {
        cachedFramePngSync = dataUrl;
        return dataUrl;
      })
      .catch((err) => {
        console.error("Failed to render luxury PDF frame:", err);
        cachedFramePngPromise = null;
        return "";
      });
  }
  return cachedFramePngPromise;
}

/**
 * Normalizes RichEditor HTML or plain-text templates for multi-page html2pdf rendering:
 * - Prevents giant page-break gaps by only marking short single-block lines with `pdf-avoid`
 * - Collapses empty paragraphs and excessive <br> gaps
 * - Converts dark black text colors to royal navy
 */
export function formatRichHtmlForPdf(raw: string): string {
  if (!raw) return "";

  const colorFixed = raw
    .replace(/color:\s*(#000000|#000|black|rgb\(\s*0\s*,\s*0\s*,\s*0\s*\))/gi, "color: #0F2952")
    .replace(/(<br\s*\/?>\s*){2,}/gi, '<br/><span style="display:block;height:4px;"></span>');

  if (!/<[a-z][\s\S]*>/i.test(colorFixed)) {
    const escaped = colorFixed
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    return escaped
      .split(/\r?\n/)
      .map((line) => {
        const trimmed = line.trim();
        if (!trimmed) return '<div style="height:4px;"></div>';
        return `<p class="pdf-avoid">${trimmed}</p>`;
      })
      .join("");
  }

  if (typeof document === "undefined") {
    return colorFixed;
  }

  const container = document.createElement("div");
  container.innerHTML = colorFixed;

  const walk = (node: HTMLElement) => {
    const children = Array.from(node.children) as HTMLElement[];
    for (const child of children) {
      const tag = child.tagName.toLowerCase();
      if (tag === "p" || tag === "div") {
        const text = (child.textContent || "").replace(/\u00a0/g, " ").trim();
        const hasMediaOrList = !!child.querySelector("ul, ol, table, img");
        if (!text && !hasMediaOrList) {
          const spacer = document.createElement("div");
          spacer.style.height = "4px";
          child.replaceWith(spacer);
          continue;
        }
        const hasBr = !!child.querySelector("br");
        const hasBlockChildren = !!child.querySelector("p, div, ul, ol, table");
        if (!hasBr && !hasBlockChildren && text.length <= 240) {
          child.classList.add("pdf-avoid");
        }
      }
      walk(child);
    }
  };

  walk(container);
  return container.innerHTML;
}

/**
 * Splits a section's HTML into { firstBlockHtml, restHtml } so the section heading
 * and its first line/item can be wrapped together with break-inside: avoid, preventing
 * orphaned headings at the bottom of a PDF page without blocking multi-page flow.
 */
export function splitSectionHtmlForPdf(raw: string): {
  firstBlockHtml: string;
  restHtml: string;
} {
  const formatted = formatRichHtmlForPdf(raw);
  if (!formatted || typeof document === "undefined") {
    return { firstBlockHtml: formatted, restHtml: "" };
  }

  const container = document.createElement("div");
  container.innerHTML = formatted;

  // Drop leading empty spacers
  while (
    container.firstChild &&
    ((container.firstChild.nodeType === Node.TEXT_NODE &&
      !(container.firstChild.textContent || "").trim()) ||
      (container.firstChild.nodeType === Node.ELEMENT_NODE &&
        !(container.firstChild as HTMLElement).textContent?.trim() &&
        !(container.firstChild as HTMLElement).querySelector("img")))
  ) {
    container.removeChild(container.firstChild);
  }

  const firstNode = container.firstChild;
  if (!firstNode) {
    return { firstBlockHtml: "", restHtml: "" };
  }

  // Case A: First node is an inline/text node (e.g. "6 Months" or "Title<br>Line 1")
  if (firstNode.nodeType === Node.TEXT_NODE || (firstNode instanceof HTMLElement && !["P", "DIV", "UL", "OL", "TABLE"].includes(firstNode.tagName))) {
    const firstWrap = document.createElement("div");
    firstWrap.className = "pdf-avoid";
    while (container.firstChild) {
      const n = container.firstChild;
      if (n instanceof HTMLElement && (n.tagName === "BR" || ["P", "DIV", "UL", "OL", "TABLE"].includes(n.tagName))) {
        if (n.tagName === "BR") container.removeChild(n);
        break;
      }
      firstWrap.appendChild(n);
    }
    return {
      firstBlockHtml: firstWrap.outerHTML,
      restHtml: container.innerHTML,
    };
  }

  const firstEl = firstNode as HTMLElement;

  // Case B: First element is a list (<ul> or <ol>) with multiple items
  if ((firstEl.tagName === "UL" || firstEl.tagName === "OL") && firstEl.children.length > 1) {
    const firstList = document.createElement(firstEl.tagName.toLowerCase());
    firstList.className = firstEl.className;
    const firstLi = firstEl.children[0];
    firstList.appendChild(firstLi);

    if (firstEl.tagName === "OL") {
      const currentStart = Number(firstEl.getAttribute("start") || "1");
      firstEl.setAttribute("start", String(currentStart + 1));
    }

    return {
      firstBlockHtml: firstList.outerHTML,
      restHtml: container.innerHTML,
    };
  }

  // Case C: First element is a <p> or <div> containing <br> and long content -> split at first <br>
  if ((firstEl.tagName === "P" || firstEl.tagName === "DIV") && firstEl.querySelector("br") && (firstEl.textContent || "").length > 160) {
    const firstLine = document.createElement(firstEl.tagName.toLowerCase());
    firstLine.className = "pdf-avoid";
    while (firstEl.firstChild) {
      const child = firstEl.firstChild;
      if (child instanceof HTMLElement && child.tagName === "BR") {
        firstEl.removeChild(child);
        break;
      }
      firstLine.appendChild(child);
    }
    return {
      firstBlockHtml: firstLine.outerHTML,
      restHtml: container.innerHTML,
    };
  }

  // Case D: Normal first block element -> extract firstEl, leave rest
  container.removeChild(firstEl);
  firstEl.classList.add("pdf-avoid");
  return {
    firstBlockHtml: firstEl.outerHTML,
    restHtml: container.innerHTML,
  };
}
