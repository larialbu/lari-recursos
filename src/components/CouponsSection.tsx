import type { CouponItem, Locale } from '../data/resources';
import type { TranslationDict } from '../i18n/translations';

interface CouponsSectionProps {
  locale: Locale;
  t: TranslationDict['coupons'];
  coupons: CouponItem[];
  toastCopiedCoupon: string;
  onCopy: (text: string, feedbackMessage: string) => Promise<void>;
}

/**
 * Renders partner coupon cards with one-click code copy and external CTAs.
 */
export function CouponsSection({
  locale,
  t,
  coupons,
  toastCopiedCoupon,
  onCopy,
}: CouponsSectionProps) {
  if (coupons.length === 0) return null;

  return (
    <section id="cupons" className="resource-section" aria-labelledby="coupons-heading">
      <div className="section-header">
        <div>
          <span className="section-kicker">{t.kicker}</span>
          <h2 id="coupons-heading" className="section-title">
            {t.title}
          </h2>
        </div>
      </div>

      <div className="coupons-grid">
        {coupons.map((coupon) => (
          <article key={coupon.id} className="card">
            <div>
              <div className="card-top-row">
                <span className="partner-tag">{coupon.partner}</span>
                {coupon.code && (
                  <button
                    type="button"
                    className="coupon-copy-btn"
                    onClick={() => onCopy(coupon.code!, `${toastCopiedCoupon} ${coupon.code}`)}
                    aria-label={`${t.copyCode} ${coupon.code}`}
                  >
                    <span>{coupon.code}</span>
                    <span aria-hidden="true">⧉</span>
                  </button>
                )}
              </div>
              <h3 className="card-title">{coupon.title[locale]}</h3>
              <p className="card-text">{coupon.description[locale]}</p>
            </div>

            <div>
              <a
                href={coupon.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-soft"
              >
                {coupon.ctaLabel[locale]} ↗
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
