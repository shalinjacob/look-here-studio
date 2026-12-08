import WaLink from "./WaLink";

/** how to ask for a different size. No prices here: every custom size is quoted. */
export default function CustomSizeAsk({ message }: { message: string }) {
  return (
    <aside className="sizeask" aria-label="Custom sizes">
      <p className="sizeask__title">Need a different size?</p>
      <p>
        Tell us the wall width, send a photo of the spot, and your city. We&apos;ll reply, usually within a day,
        with whether we can make it, a price and a mock-up. Custom sizes are final sale, so we agree every
        detail before you pay.
      </p>
      <WaLink text={message} className="cta cta--link">
        <span className="cta__label">ASK ABOUT SIZE ON WHATSAPP</span>
        <span className="cta__arrow">→</span>
      </WaLink>
    </aside>
  );
}
