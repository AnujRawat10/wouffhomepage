import {useLoaderData, Link} from 'react-router';
import {getPaginationVariables, Image} from '@shopify/hydrogen';
import {PaginatedResourceSection} from '~/components/PaginatedResourceSection';
import Header from '~/components/Header';
import RightAroundCorner from '~/components/RightAroundCorner';
/**
 * @param {LoaderFunctionArgs} args
 */
export async function loader(args) {
  const deferredData = loadDeferredData(args);
  const criticalData = await loadCriticalData(args);
  return {...deferredData, ...criticalData};
}

async function loadCriticalData({context, request}) {
  const paginationVariables = getPaginationVariables(request, {
    pageBy: 4, // ← unchanged (keep your existing pagination behavior)
  });

  const [{collections}] = await Promise.all([
    context.storefront.query(COLLECTIONS_QUERY, {variables: paginationVariables}),
  ]);

  return {collections};
}

function loadDeferredData() {
  return {};
}

export default function Collections() {
  const {collections} = useLoaderData();

  return (
    
    <div className="collections-modern bg-black text-white">
       <Header/>
      {/* Hero / Intro */}
      <section className="pt-24 md:pt-32">
        <div className="mx-auto  px-4 md:px-8">
          <h1 className="text-[clamp(36px,8vw,120px)] font-extrabold leading-[0.95] tracking-tight uppercase">
            Go Explore Our{' '}
            <span className="text-[#696969]">Collections</span>
          </h1>
          <p className="mt-4 max-w-2xl text-white/70">
            Browse all our bold and delicious collections—discover your new
            favorite today.
          </p>
        </div>
      </section>

      {/* Cards grid (uses your PaginatedResourceSection) */}
      <section className="mt-10 md:mt-14">
        <div className="mx-auto  px-4 md:px-8">
          <PaginatedResourceSection
            connection={collections}
            // modern 1/2/3-column grid, responsive
            resourcesClassName="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          >
            {({node: collection, index}) => (
              <CollectionCard
                key={collection.id}
                collection={collection}
                index={index}
              />
            )}
          </PaginatedResourceSection>
          <RightAroundCorner/>
        </div>
      </section>

      {/* bottom spacing */}
      <div className="h-16 md:h-24" />
    </div>
  );
}

/** Single card — purely presentational */
function CollectionCard({collection, index}) {
  return (
    <Link
      prefetch="intent"
      to={`/collections/${collection.handle}`}
      className="
        group relative overflow-hidden
        rounded-3xl border border-white/10 bg-neutral-900/40
        transition
        hover:border-[#696969] hover:shadow-[0_10px_40px_rgba(39,170,225,0.25)]
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#696969]/70
      "
    >
      {/* media */}
      <div className="relative aspect-[4/5]">
        {collection?.image ? (
          <Image
            alt={collection.image.altText || collection.title}
            data={collection.image}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            loading={index < 3 ? 'eager' : undefined}
            className="
              absolute inset-0 h-full w-full object-cover
              transition-transform duration-500
              group-hover:scale-105
            "
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[#0b0b0b] to-[#111]" />
        )}

        {/* subtle overlay + accent on hover */}
        <div
          className="
            pointer-events-none absolute inset-0
            bg-gradient-to-t from-black/60 via-black/10 to-black/0
            transition-colors
            group-hover:from-[#696969]/25
          "
        />
      </div>

      {/* text */}
      <div className="relative z-[1] p-5 md:p-6">
        <h5 className="text-xl md:text-2xl font-extrabold tracking-tight">
          {collection.title}
        </h5>
        <div className="mt-2 inline-flex items-center gap-2 text-sm text-white/70 transition-colors group-hover:text-[#696969]">
          Shop now
          <svg
            aria-hidden="true"
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path d="M5 12h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </Link>
  );
}

const COLLECTIONS_QUERY = `#graphql
  fragment Collection on Collection {
    id
    title
    handle
    image {
      id
      url
      altText
      width
      height
    }
  }
  query StoreCollections(
    $country: CountryCode
    $endCursor: String
    $first: Int
    $language: LanguageCode
    $last: Int
    $startCursor: String
  ) @inContext(country: $country, language: $language) {
    collections(
      first: $first,
      last: $last,
      before: $startCursor,
      after: $endCursor
    ) {
      nodes {
        ...Collection
      }
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
    }
  }
`;

/** @typedef {import('@shopify/remix-oxygen').LoaderFunctionArgs} LoaderFunctionArgs */
/** @typedef {import('storefrontapi.generated').CollectionFragment} CollectionFragment */
/** @typedef {import('@shopify/remix-oxygen').SerializeFrom<typeof loader>} LoaderReturnData */
