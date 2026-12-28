import test from "node:test";
import assert from "node:assert/strict";
import { PDFDocument } from "pdf-lib";
import { itemNotes, readOrder, type OrderLine } from "../lib/orderRecord";
import { invoicePdf, labelPdf } from "../lib/invoice";

const lines: OrderLine[] = [
  { name: "Cat Nap (A4; framed x2 @home)", qty: 2, price: 899 },
  { name: "Cherry Bomb Magnet", qty: 1, price: 449 },
];
const notes = { ...itemNotes(lines), items_total: "2247", shipping_fee: "0", name: "Asha ✨", address: "A".repeat(200), pincode: "560016", gift: "yes: Happy day" };
const order = readOrder("order_ABC", "pay_1", { amount: 224700, notes });

test("order lines survive the trip through Razorpay notes", () => {
  assert.deepEqual(order.lines, lines);
  assert.equal(order.gift, true);
  assert.equal(order.giftNote, "Happy day");
});

test("a cut-off item list is not printed as line prices", () => {
  const many = Array.from({ length: 40 }, () => lines[0]);
  const n = itemNotes(many);
  assert.equal(Object.keys(n).length, 4);
  assert.equal(readOrder("order_A", "pay", { amount: 100, notes: { ...n, items_total: "71920" } }).lines.length, 0);
});

test("invoice and label are PDFs, even with emoji and long words", async () => {
  for (const bytes of [await invoicePdf(order), await labelPdf(order)]) {
    assert.equal((await PDFDocument.load(bytes)).getPageCount(), 1);
  }
});
