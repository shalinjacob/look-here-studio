import { PDFDocument, PDFFont, PDFPage, StandardFonts, rgb } from "pdf-lib";
import { BUSINESS, GRIEVANCE_PHONE } from "@/config/business";
import { BRAND_NAME, EMAIL } from "@/lib/site";
import { orderRef, type OrderRecord } from "@/lib/orderRecord";

// The printable PDFs for a paid order. The built-in PDF fonts have no rupee sign
// (prices read "Rs.") and only cover Latin text; anything else prints as "?".

const money = (n: number) => `Rs. ${n.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
const printable = (s: string) => s.replace(/\s+/g, " ").replace(/[^\x20-\x7E\xA0-\xFF]/g, "?");

function wrap(text: string, font: PDFFont, size: number, width: number): string[] {
  const out: string[] = [];
  let line = "";
  for (let word of printable(text).split(" ")) {
    const next = line ? `${line} ${word}` : word;
    if (font.widthOfTextAtSize(next, size) <= width) {
      line = next;
      continue;
    }
    if (line) out.push(line);
    // a single word wider than the column gets cut across lines
    while (font.widthOfTextAtSize(word, size) > width) {
      let i = word.length - 1;
      while (i > 1 && font.widthOfTextAtSize(word.slice(0, i), size) > width) i--;
      out.push(word.slice(0, i));
      word = word.slice(i);
    }
    line = word;
  }
  if (line) out.push(line);
  return out;
}

async function setup(size: [number, number], margin: number) {
  const doc = await PDFDocument.create();
  const regular = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  let page: PDFPage = doc.addPage(size);
  let y = size[1] - margin;
  const width = size[0] - margin * 2;

  /** wrapped text at x (from the left margin); returns nothing, moves down */
  const text = (s: string, o: { size?: number; bold?: boolean; x?: number; width?: number } = {}) => {
    const fs = o.size ?? 10;
    const font = o.bold ? bold : regular;
    for (const line of wrap(s, font, fs, o.width ?? width - (o.x ?? 0))) {
      if (y < margin + fs) {
        page = doc.addPage(size);
        y = size[1] - margin;
      }
      y -= fs * 1.35;
      page.drawText(line, { x: margin + (o.x ?? 0), y, size: fs, font });
    }
  };
  /** right-aligned text on the current baseline */
  const right = (s: string, fs = 10, isBold = false) => {
    const font = isBold ? bold : regular;
    page.drawText(s, { x: margin + width - font.widthOfTextAtSize(s, fs), y, size: fs, font });
  };
  const gap = (h: number) => void (y -= h);
  const rule = () => {
    y -= 8;
    page.drawLine({ start: { x: margin, y }, end: { x: margin + width, y }, thickness: 0.7, color: rgb(0, 0, 0) });
    y -= 4;
  };
  return { doc, text, right, gap, rule, width };
}

const seller = () =>
  [BUSINESS.legalName, BUSINESS.address, `${GRIEVANCE_PHONE} · ${EMAIL}`, BUSINESS.gstin && `GSTIN: ${BUSINESS.gstin}`].filter(
    Boolean
  ) as string[];

const cityLine = (o: OrderRecord) => [o.city, o.pincode].filter(Boolean).join(" ");

/** A4 invoice */
export async function invoicePdf(o: OrderRecord): Promise<Uint8Array> {
  const { doc, text, right, gap, rule, width } = await setup([595.28, 841.89], 48);
  text(BRAND_NAME.toUpperCase(), { size: 18, bold: true });
  seller().forEach((s) => text(s, { size: 9 }));
  gap(18);
  text("INVOICE", { size: 14, bold: true });
  text(`Invoice no. ${orderRef(o.orderId)}`);
  text(`Date: ${o.date}`);
  text(`Paid online · Razorpay payment ${o.paymentId}`);
  gap(14);
  text("BILL AND SHIP TO", { bold: true });
  [o.name, o.address, cityLine(o), `Phone: +91 ${o.phone}`, o.email].forEach((s) => text(s));
  gap(12);
  rule();
  text("ITEM", { bold: true });
  right("AMOUNT", 10, true);
  rule();
  if (o.lines.length) {
    for (const l of o.lines) {
      text(`${l.name}  (${l.qty} x ${money(l.price)})`, { width: width - 90 });
      right(money(l.qty * l.price));
      gap(4);
    }
  } else {
    text(o.itemsText || "Items as ordered", { width: width - 90 });
    right(money(o.total - o.shippingFee));
  }
  rule();
  text("Shipping");
  right(o.shippingFee ? money(o.shippingFee) : "Included");
  text("TOTAL PAID", { size: 12, bold: true });
  right(money(o.total), 12, true);
  gap(24);
  text("Thank you for your order.");
  return doc.save();
}

/** 4 x 6 inch parcel label: no prices, so it is safe on a gift */
export async function labelPdf(o: OrderRecord): Promise<Uint8Array> {
  const { doc, text, gap, rule } = await setup([288, 432], 18);
  text("SHIP TO", { size: 10, bold: true });
  gap(4);
  text(o.name, { size: 18, bold: true });
  text(o.address, { size: 13 });
  text(o.city, { size: 13 });
  text(`PIN ${o.pincode}`, { size: 20, bold: true });
  text(`Phone: +91 ${o.phone}`, { size: 13 });
  gap(8);
  rule();
  text("FROM", { size: 9, bold: true });
  text(BRAND_NAME, { size: 10, bold: true });
  seller().forEach((s) => text(s, { size: 9 }));
  rule();
  text(`Order ${orderRef(o.orderId)} · ${o.date}${o.gift ? " · GIFT" : ""}`, { size: 9 });
  return doc.save();
}
