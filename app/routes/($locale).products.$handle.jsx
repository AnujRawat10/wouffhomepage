import {useLoaderData} from 'react-router';
import {
  getSelectedProductOptions,
  Analytics,
  useOptimisticVariant,
  getProductOptions,
  getAdjacentAndFirstAvailableVariants,
  useSelectedOptionInUrlParam,
} from '@shopify/hydrogen';
import {ProductPrice} from '~/components/ProductPrice';
import {ProductImage} from '~/components/ProductImage';
import {ProductForm} from '~/components/ProductForm';
import {redirectIfHandleIsLocalized} from '~/lib/redirect';

/**
 * @type {MetaFunction<typeof loader>}
 */
export const meta = ({data}) => {
  return [
    {title: `Hydrogen | ${data?.product.title ?? ''}`},
    {
      rel: 'canonical',
      href: `/products/${data?.product.handle}`,
    },
  ];
};

/**
 * @param {LoaderFunctionArgs} args
 */
export async function loader(args) {
  const deferredData = loadDeferredData(args);
  const criticalData = await loadCriticalData(args);
  return {...deferredData, ...criticalData};
}

async function loadCriticalData({context, params, request}) {
  const {handle} = params;
  const {storefront} = context;

  if (!handle) throw new Error('Expected product handle to be defined');

  const [{product}] = await Promise.all([
    storefront.query(PRODUCT_QUERY, {
      variables: {handle, selectedOptions: getSelectedProductOptions(request)},
    }),
  ]);

  if (!product?.id) throw new Response(null, {status: 404});

  redirectIfHandleIsLocalized(request, {handle, data: product});
  return {product};
}

function loadDeferredData() {
  return {};
}

/* ---------------- UI Helpers (pure UI – no Shopify logic changed) --------------- */

const ACCENT = '#27aae1';

const FEATURE_CARDS = [
  {big: '60mg', small: 'CAFFEINE'},
  {big: '20g', small: 'PROTEIN'},
  {big: '0g', small: 'SUGAR'},
  {big: '90', small: 'CALORIES'},
  {big: 'ZERO', small: 'LACTOSE'},
];

function excerptFromHtml(html, len = 220) {
  if (!html) return '';
  const text = html.replace(/<[^>]+>/g, '');
  return text.length > len ? text.slice(0, len).trim() + '…' : text;
}

/* --------------------------------- Page --------------------------------- */

export default function Product() {
  const {product} = useLoaderData();

  const selectedVariant = useOptimisticVariant(
    product.selectedOrFirstAvailableVariant,
    getAdjacentAndFirstAvailableVariants(product),
  );

  useSelectedOptionInUrlParam(selectedVariant.selectedOptions);

  const productOptions = getProductOptions({
    ...product,
    selectedOrFirstAvailableVariant: selectedVariant,
  });

  const {title, descriptionHtml} = product;
  const heroImg = selectedVariant?.image?.url;

  return (
    <main className="bg-black text-white">
      {/* ========================= HERO ========================= */}
      <section className="relative min-h-[90svh] overflow-hidden">
        {heroImg ? (
          <img
            src={heroImg}
            alt={selectedVariant?.image?.altText ?? title}
            className="absolute inset-0 h-full w-full object-cover"
            aria-hidden
          />
        ) : null}
        <div className="absolute inset-0 bg-black/35" />

        <div className="relative mx-auto w-full max-w-[1400px] px-4 md:px-8">
          <div className="grid grid-cols-12 gap-6 md:gap-8 items-center min-h-[90svh]">
            <div className="col-span-12 lg:col-span-7">
              <h1 className="leading-[0.9] tracking-tight font-extrabold uppercase text-[48px] sm:text-[72px] md:text-[100px] lg:text-[124px]">
                {title}
              </h1>
            </div>

            <div className="col-span-12 lg:col-span-5 lg:pl-10">
              {descriptionHtml ? (
                <p className="text-white/90 text-base md:text-lg max-w-[520px]">
                  {excerptFromHtml(descriptionHtml, 380)}
                </p>
              ) : null}

              <div className="mt-6 text-2xl md:text-3xl font-semibold">
                <ProductPrice
                  price={selectedVariant?.price}
                  compareAtPrice={selectedVariant?.compareAtPrice}
                />
              </div>

              <div className="mt-6">
                <a
                  href="#purchase"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 font-semibold text-black shadow-[0_12px_36px_rgba(39,170,225,.35)] hover:opacity-95 focus:outline-none focus-visible:ring-2"
                  style={{['--accent']: ACCENT}}
                >
                  Customize & Add to cart
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== FEATURE CARDS ===================== */}
      {/* Added more space ABOVE (less overlap) and BELOW (mb) */}
      <section className="-mt-12 md:-mt-8 relative z-[2] mb-10 md:mb-14">
        <div className="mx-auto w-full max-w-[1400px] px-4 md:px-8">
          {/* A tiny top padding to visually separate from hero even on tight viewports */}
          <div className="pt-2 md:pt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 md:gap-6">
              {FEATURE_CARDS.map((f, i) => (
                <div
                  key={i}
                  className="rounded-[14px] bg-white/90 text-[#5a3a2a] ring-1 ring-white/30 shadow-[0_20px_80px_rgba(0,0,0,.35)] overflow-hidden"
                >
                  <div className="px-6 py-6 text-center">
                    <div className="text-[56px] md:text-[72px] leading-none font-extrabold">{f.big}</div>
                    <div className="mt-3 text-2xl md:text-3xl font-extrabold tracking-wide">{f.small}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===================== DETAILS / NUTRITION ===================== */}
      {/* Switched to your color scheme: black bg, white text, accent bar */}
      <section className="relative py-16 md:py-22 bg-black text-white">
        <div className="mx-auto w-full max-w-[1400px] px-4 md:px-8">
          <div className="grid grid-cols-12 gap-8 md:gap-12 items-start">
            {/* Left: Big heading + copy + purchase card */}
            <div className="col-span-12 lg:col-span-6">
              <div className="mb-6">
                <h2 className="text-[52px] md:text-[84px] leading-[0.9] font-extrabold">
                  NUTRITION <span className="text-[32px] md:text-[56px] align-top">&amp;</span>
                </h2>
                <div
                  className="inline-block rotate-[-3deg] bg-[var(--accent)] px-4 py-2 -mt-2"
                  style={{['--accent']: ACCENT}}
                >
                  <span className="text-black text-[52px] md:text-[84px] leading-[0.9] font-extrabold tracking-tight">
                    INGREDIENTS
                  </span>
                </div>
              </div>

              {descriptionHtml ? (
                <div
                  className="prose prose-invert prose-lg max-w-none"
                  dangerouslySetInnerHTML={{__html: descriptionHtml}}
                />
              ) : null}

              {/* Purchase Card (sticky) — dark glass w/ white rings */}
              <div id="purchase" className="mt-8">
                <div className="rounded-2xl bg-white/[.06] backdrop-blur-md ring-1 ring-white/10 p-5 md:p-6 shadow-[0_18px_60px_rgba(0,0,0,.35)] lg:sticky lg:top-24">
                  <div className="flex items-center justify-between gap-4">
                    <div className="text-xl font-semibold">
                      <ProductPrice
                        price={selectedVariant?.price}
                        compareAtPrice={selectedVariant?.compareAtPrice}
                      />
                    </div>
                  </div>

                  <div className="mt-4">
                    <ProductForm
                      productOptions={productOptions}
                      selectedVariant={selectedVariant}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Big image with soft light halo adjusted for dark bg */}
            <div className="col-span-12 lg:col-span-6">
              <div className="relative mx-auto max-w-[640px]">
                <div className="absolute -inset-6 rounded-[40px] bg-white/10 blur-2xl" aria-hidden />
                <ProductImage image={selectedVariant?.image} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Analytics.ProductView
        data={{
          products: [
            {
              id: product.id,
              title: product.title,
              price: selectedVariant?.price?.amount || '0',
              vendor: product.vendor,
              variantId: selectedVariant?.id || '',
              variantTitle: selectedVariant?.title || '',
              quantity: 1,
            },
          ],
        }}
      />
    </main>
  );
}

/* ----------------------- GraphQL (unchanged) ----------------------- */

const PRODUCT_VARIANT_FRAGMENT = `#graphql
  fragment ProductVariant on ProductVariant {
    availableForSale
    compareAtPrice {
      amount
      currencyCode
    }
    id
    image {
      __typename
      id
      url
      altText
      width
      height
    }
    price {
      amount
      currencyCode
    }
    product {
      title
      handle
    }
    selectedOptions {
      name
      value
    }
    sku
    title
    unitPrice {
      amount
      currencyCode
    }
  }
`;

const PRODUCT_FRAGMENT = `#graphql
  fragment Product on Product {
    id
    title
    vendor
    handle
    descriptionHtml
    description
    encodedVariantExistence
    encodedVariantAvailability
    options {
      name
      optionValues {
        name
        firstSelectableVariant {
          ...ProductVariant
        }
        swatch {
          color
          image {
            previewImage {
              url
            }
          }
        }
      }
    }
    selectedOrFirstAvailableVariant(selectedOptions: $selectedOptions, ignoreUnknownOptions: true, caseInsensitiveMatch: true) {
      ...ProductVariant
    }
    adjacentVariants (selectedOptions: $selectedOptions) {
      ...ProductVariant
    }
    seo {
      description
      title
    }
  }
  ${PRODUCT_VARIANT_FRAGMENT}
`;

const PRODUCT_QUERY = `#graphql
  query Product(
    $country: CountryCode
    $handle: String!
    $language: LanguageCode
    $selectedOptions: [SelectedOptionInput!]!
  ) @inContext(country: $country, language: $language) {
    product(handle: $handle) {
      ...Product
    }
  }
  ${PRODUCT_FRAGMENT}
`;

/** @typedef {import('@shopify/remix-oxygen').LoaderFunctionArgs} LoaderFunctionArgs */
/** @template T @typedef {import('react-router').MetaFunction<T>} MetaFunction */
/** @typedef {import('@shopify/remix-oxygen').SerializeFrom<typeof loader>} LoaderReturnData */
