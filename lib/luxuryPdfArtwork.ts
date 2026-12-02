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
 * Generates the raw SVG markup for the gold peacock-feather & filigree frame (transparent background).
 */
export function getLuxuryFrameSvgString(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 794 1123" width="794" height="1123" fill="none">
  <!-- Subtle outer frame -->
  <rect x="16" y="16" width="762" height="1091" stroke="#D4B475" stroke-width="1.1" stroke-opacity="0.65" />
  <rect x="22" y="22" width="750" height="1079" stroke="#DFCCA4" stroke-width="0.7" stroke-opacity="0.55" />

  <!-- ================= TOP-LEFT CORNER FILIGREE & PLUMES ================= -->
  <g stroke="#C5A059" stroke-linecap="round" opacity="0.72">
    <path d="M 16 18 C 85 18, 165 42, 235 88" stroke-width="1.3" />
    <path d="M 16 28 C 75 45, 130 78, 178 128" stroke-width="1.1" />
    <path d="M 18 16 C 32 95, 58 178, 108 248" stroke-width="1.2" />
    <path d="M 28 16 C 52 82, 85 140, 135 188" stroke-width="0.95" />
    <!-- Feather wisps top edge -->
    <path d="M 48 20 C 110 8, 178 18, 245 48" stroke-width="0.95" />
    <path d="M 92 24 C 158 14, 224 30, 290 66" stroke-width="0.85" />
    <path d="M 145 32 C 215 24, 275 42, 338 74" stroke-width="0.8" />
    <path d="M 210 42 C 275 30, 335 45, 392 68" stroke-width="0.75" />
    <!-- Swirl curls -->
    <path d="M 55 58 C 78 46, 98 64, 82 82 C 70 95, 52 86, 60 72" stroke-width="1.05" />
    <path d="M 26 95 C 48 112, 68 142, 52 168 C 40 186, 22 176, 30 160" stroke-width="1.0" />
    <path d="M 18 160 C 38 220, 44 285, 24 355" stroke-width="0.9" />
    <path d="M 22 210 C 52 248, 66 292, 46 335 C 34 358, 18 345, 26 328" stroke-width="0.85" />
    <path d="M 24 278 C 46 318, 46 368, 22 418" stroke-width="0.8" />
    <!-- Fine barbs -->
    <path d="M 78 34 C 118 28, 152 44, 175 68" stroke-width="0.7" />
    <path d="M 115 48 C 152 46, 182 64, 202 88" stroke-width="0.7" />
    <path d="M 42 78 C 72 86, 96 108, 112 135" stroke-width="0.7" />
    <path d="M 30 125 C 58 142, 78 168, 88 198" stroke-width="0.7" />
  </g>

  <!-- ================= TOP-RIGHT HERO PEACOCK FEATHER & SWIRLS ================= -->
  <g stroke="#C5A059" stroke-linecap="round" opacity="0.78">
    <!-- Main sweeping feather quill -->
    <path d="M 782 14 C 718 52, 636 96, 515 162" stroke-width="1.5" />
    <!-- Flowing top-edge swirls -->
    <path d="M 778 22 C 705 12, 625 18, 545 48" stroke-width="1.15" />
    <path d="M 730 18 C 645 10, 560 22, 475 58" stroke-width="0.9" />
    <path d="M 650 22 C 575 18, 500 32, 428 65" stroke-width="0.8" />
    <!-- Right-edge cascading plumes -->
    <path d="M 776 36 C 756 112, 742 192, 764 275" stroke-width="1.15" />
    <path d="M 770 85 C 736 148, 720 222, 746 305" stroke-width="0.95" />
    <path d="M 774 165 C 742 232, 738 308, 768 385" stroke-width="0.9" />
    <path d="M 768 255 C 738 318, 738 382, 768 442" stroke-width="0.85" />
    <path d="M 756 320 C 726 356, 728 398, 754 408 C 770 414, 774 390, 758 384" stroke-width="0.9" />

    <!-- Peacock Eye (Ocellus) Top-Right around (575, 128) -->
    <g transform="translate(572, 126) rotate(-28)">
      <!-- Outer feather halo -->
      <path d="M -52 0 C -38 -34, 18 -38, 48 -14 C 60 -4, 60 4, 48 14 C 18 38, -38 34, -52 0 Z" stroke-width="1.15" fill="#FCF8F0" fill-opacity="0.35" />
      <!-- Middle ring -->
      <path d="M -38 0 C -26 -24, 14 -26, 35 -9 C 43 -2, 43 2, 35 9 C 14 26, -26 24, -38 0 Z" stroke-width="1.1" />
      <!-- Heart-notched inner eye -->
      <path d="M -22 0 C -14 -14, 10 -15, 22 -5 C 26 -1, 18 0, 14 0 C 18 0, 26 1, 22 5 C 10 15, -14 14, -22 0 Z" stroke-width="1.25" fill="#C5A059" fill-opacity="0.16" />
      <ellipse cx="-2" cy="0" rx="8" ry="5" stroke-width="0.9" />
    </g>

    <!-- Delicate barbules fanning from Top-Right feather quill -->
    <path d="M 748 34 C 702 18, 650 22, 604 44" stroke-width="0.75" />
    <path d="M 730 44 C 682 32, 632 38, 586 62" stroke-width="0.75" />
    <path d="M 712 54 C 664 46, 616 54, 572 78" stroke-width="0.75" />
    <path d="M 692 66 C 646 60, 600 70, 560 92" stroke-width="0.75" />
    <path d="M 672 78 C 630 74, 588 86, 550 106" stroke-width="0.75" />
    <path d="M 744 38 C 728 84, 696 128, 652 164" stroke-width="0.75" />
    <path d="M 724 48 C 708 96, 676 142, 630 176" stroke-width="0.75" />
    <path d="M 702 60 C 686 108, 654 152, 608 184" stroke-width="0.75" />
    <path d="M 680 72 C 664 118, 632 160, 586 188" stroke-width="0.75" />
    <path d="M 658 84 C 642 128, 610 166, 564 192" stroke-width="0.75" />
    <path d="M 636 96 C 618 136, 588 172, 542 195" stroke-width="0.7" />
    <!-- Extra trailing wisps below eye -->
    <path d="M 530 154 C 500 174, 466 182, 434 176" stroke-width="0.8" />
    <path d="M 552 162 C 522 192, 488 206, 452 202" stroke-width="0.75" />
    <path d="M 578 164 C 556 202, 524 222, 488 222" stroke-width="0.75" />
    <path d="M 686 145 C 712 175, 722 215, 704 248 C 692 268, 670 258, 678 240" stroke-width="0.9" />
  </g>

  <!-- ================= MID-SIDE DELICATE FRAMING ================= -->
  <g stroke="#C5A059" stroke-linecap="round" opacity="0.52">
    <!-- Left mid margin -->
    <path d="M 18 425 C 34 475, 34 535, 18 590" stroke-width="0.85" />
    <path d="M 22 495 C 44 520, 44 555, 22 580" stroke-width="0.75" />
    <path d="M 18 615 C 36 665, 32 720, 18 770" stroke-width="0.85" />
    <!-- Right mid margin -->
    <path d="M 776 450 C 758 505, 758 565, 776 620" stroke-width="0.85" />
    <path d="M 772 520 C 748 545, 748 582, 772 608" stroke-width="0.75" />
    <path d="M 776 645 C 756 700, 756 755, 776 810" stroke-width="0.85" />
  </g>

  <!-- ================= BOTTOM-LEFT HERO PEACOCK FEATHER & SWIRLS ================= -->
  <g stroke="#C5A059" stroke-linecap="round" opacity="0.78">
    <!-- Main sweeping feather quill -->
    <path d="M 12 1110 C 66 1044, 134 972, 232 872" stroke-width="1.5" />
    <!-- Left-edge upward plumes -->
    <path d="M 18 1098 C 12 1018, 22 932, 54 845" stroke-width="1.15" />
    <path d="M 24 1052 C 16 972, 28 892, 64 812" stroke-width="0.9" />
    <path d="M 22 980 C 18 908, 34 842, 68 778" stroke-width="0.8" />
    <!-- Bottom-edge swirling plumes -->
    <path d="M 28 1106 C 102 1088, 178 1084, 265 1106" stroke-width="1.15" />
    <path d="M 76 1100 C 152 1068, 228 1064, 315 1098" stroke-width="0.95" />
    <path d="M 148 1104 C 224 1076, 304 1078, 385 1108" stroke-width="0.9" />
    <path d="M 242 1106 C 308 1084, 378 1086, 445 1108" stroke-width="0.85" />
    <path d="M 295 1096 C 335 1068, 378 1070, 392 1094 C 400 1108, 376 1112, 368 1098" stroke-width="0.9" />

    <!-- Peacock Eye (Ocellus) Bottom-Left around (178, 930) -->
    <g transform="translate(182, 926) rotate(-48)">
      <!-- Outer feather halo -->
      <path d="M -54 0 C -40 -36, 20 -40, 50 -15 C 62 -4, 62 4, 50 15 C 20 40, -40 36, -54 0 Z" stroke-width="1.15" fill="#FCF8F0" fill-opacity="0.35" />
      <!-- Middle ring -->
      <path d="M -40 0 C -28 -25, 15 -27, 36 -10 C 44 -2, 44 2, 36 10 C 15 27, -28 25, -40 0 Z" stroke-width="1.1" />
      <!-- Heart-notched inner eye -->
      <path d="M -23 0 C -15 -15, 11 -16, 23 -5 C 27 -1, 19 0, 14 0 C 19 0, 27 1, 23 5 C 11 16, -15 15, -23 0 Z" stroke-width="1.25" fill="#C5A059" fill-opacity="0.16" />
      <ellipse cx="-2" cy="0" rx="8" ry="5" stroke-width="0.9" />
    </g>

    <!-- Delicate barbules fanning from Bottom-Left feather quill -->
    <path d="M 32 1082 C 18 1032, 26 978, 52 928" stroke-width="0.75" />
    <path d="M 46 1066 C 34 1018, 44 966, 70 918" stroke-width="0.75" />
    <path d="M 60 1050 C 50 1002, 62 954, 88 908" stroke-width="0.75" />
    <path d="M 74 1034 C 66 988, 78 942, 106 898" stroke-width="0.75" />
    <path d="M 90 1018 C 82 974, 96 930, 124 888" stroke-width="0.75" />
    <path d="M 36 1084 C 82 1068, 130 1038, 168 994" stroke-width="0.75" />
    <path d="M 50 1068 C 98 1052, 144 1022, 182 978" stroke-width="0.75" />
    <path d="M 64 1052 C 112 1036, 158 1006, 196 962" stroke-width="0.75" />
    <path d="M 78 1036 C 126 1020, 172 990, 208 946" stroke-width="0.75" />
    <path d="M 94 1020 C 140 1004, 184 974, 218 930" stroke-width="0.75" />
    <path d="M 110 1004 C 154 988, 196 958, 226 914" stroke-width="0.7" />
    <!-- Trailing wisps above eye -->
    <path d="M 206 898 C 232 866, 250 832, 248 798" stroke-width="0.8" />
    <path d="M 218 914 C 252 886, 274 854, 276 818" stroke-width="0.75" />
    <path d="M 224 934 C 266 914, 294 886, 302 850" stroke-width="0.75" />
    <path d="M 152 1028 C 186 1052, 224 1058, 254 1038 C 272 1026, 260 1006, 242 1016" stroke-width="0.9" />
  </g>

  <!-- ================= BOTTOM-RIGHT CORNER FILIGREE & SWIRLS ================= -->
  <g stroke="#C5A059" stroke-linecap="round" opacity="0.72">
    <path d="M 778 1106 C 708 1106, 628 1084, 558 1038" stroke-width="1.3" />
    <path d="M 778 1094 C 718 1078, 662 1046, 614 996" stroke-width="1.1" />
    <path d="M 776 1106 C 762 1026, 736 942, 686 872" stroke-width="1.2" />
    <path d="M 766 1106 C 742 1038, 708 980, 658 932" stroke-width="0.95" />
    <!-- Feather wisps bottom edge -->
    <path d="M 745 1104 C 682 1114, 614 1104, 546 1074" stroke-width="0.95" />
    <path d="M 702 1098 C 636 1108, 570 1092, 504 1058" stroke-width="0.85" />
    <path d="M 648 1090 C 578 1098, 518 1080, 456 1050" stroke-width="0.8" />
    <!-- Swirl curls -->
    <path d="M 738 1064 C 714 1076, 694 1058, 710 1040 C 722 1027, 740 1036, 732 1050" stroke-width="1.05" />
    <path d="M 768 1026 C 746 1008, 726 978, 742 952 C 754 934, 772 944, 764 960" stroke-width="1.0" />
    <path d="M 776 960 C 756 900, 750 835, 770 765" stroke-width="0.9" />
    <path d="M 772 912 C 742 874, 728 830, 748 788 C 760 764, 776 776, 768 794" stroke-width="0.85" />
    <!-- Fine barbs -->
    <path d="M 716 1088 C 676 1094, 642 1078, 618 1054" stroke-width="0.7" />
    <path d="M 678 1074 C 642 1076, 612 1058, 592 1034" stroke-width="0.7" />
    <path d="M 752 1044 C 722 1036, 698 1014, 682 986" stroke-width="0.7" />
    <path d="M 764 996 C 736 978, 716 952, 706 922" stroke-width="0.7" />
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
