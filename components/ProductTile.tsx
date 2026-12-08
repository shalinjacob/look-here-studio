import Link from "next/link";
import SmartImage from "./SmartImage";
import Reveal from "./Reveal";
import TileBuy from "./TileBuy";
import { badge, formatPrice, isPurchasable, hasPriceRange, isComingSoon, fullName } from "@/data/products";
import { altFor } from "@/data/images";
import type { Product } from "@/lib/types";

// The clickable object tile used across the site. The whole tile is the link —
// image, name and object number all open the product page (per spec 6F/6A).

export default function ProductTile({
  product: p,
  delay = 0,
  buy = false,
}: {
  product: Product;
  delay?: number;
  /** show BUY NOW / ADD TO CART under the tile */
  buy?: boolean;
}) {
  // second image = lifestyle context revealed on hover (Mejuri "shop the look")
  const hoverSrc = p.lifestyleImages[0] ?? p.images[1];
  return (
    <Reveal as="article" delay={delay} className={buy ? "tile tile--buy" : "tile"}>
      <Link href={`/objects/${p.slug}`} className="tile__link">
        <div className={`tile__frame${p.imageFit === "cover" ? " tile__frame--cover" : ""}`}>
          <SmartImage
            src={p.images[0]}
            alt={altFor(p.images[0], fullName(p))}
            fit={p.imageFit ?? "contain"}
            className="tile__img"
            fallback={<div className="tile__ph">{p.objectNumber}</div>}
          />
          {hoverSrc && (
            <SmartImage
              src={hoverSrc}
              alt={altFor(hoverSrc, fullName(p))}
              fit="cover"
              className="tile__img tile__img--hover"
              fallback={null}
            />
          )}
          <span className="tile__open" aria-hidden>
            OPEN →
          </span>
        </div>
        <div className="tile__meta">
          <span className="tile__num">{p.objectNumber}</span>
          <h3 className="tile__name">{p.name}</h3>
          {p.subName && <span className="tile__sub">{p.subName}</span>}
          <span className="tile__cat">{p.category}</span>
          <div className="tile__foot">
            <span className="tile__price">
              {isComingSoon(p)
                ? "COMING SOON"
                : isPurchasable(p)
                ? `${hasPriceRange(p) ? "FROM " : ""}${formatPrice(p.price, p.currency)}`
                : p.price != null
                  ? `${formatPrice(p.price, p.currency)} · WISHLIST`
                  : badge(p)}
            </span>
          </div>
        </div>
      </Link>
      {buy && <TileBuy product={p} />}
    </Reveal>
  );
}
