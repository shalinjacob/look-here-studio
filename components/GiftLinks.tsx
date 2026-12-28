import CTA from "./CTA";

/** the gifting pages, as black-box buttons */
export default function GiftLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`giftlinks ${className}`.trim()}>
      <span className="giftlinks__label">GIFTING?</span>
      <CTA href="/christmas-gifts">CHRISTMAS</CTA>
      <CTA href="/gifts-for-people-who-have-everything">HAS EVERYTHING</CTA>
    </div>
  );
}
