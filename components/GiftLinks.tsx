import CTA from "./CTA";

/** the three gifting pages, as black-box buttons */
export default function GiftLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`giftlinks ${className}`.trim()}>
      <span className="giftlinks__label">GIFTING?</span>
      <CTA href="/secret-santa-gifts">SECRET SANTA</CTA>
      <CTA href="/christmas-gifts">CHRISTMAS</CTA>
      <CTA href="/gifts-for-people-who-have-everything">HAS EVERYTHING</CTA>
    </div>
  );
}
