import {Suspense} from 'react';
import {Await, NavLink} from 'react-router';

export function Footer({footer: footerPromise, header, publicStoreDomain}) {
  const videoSrc = "/video/loading1.mp4"; // file under /public/video/loading.mp4

  return (
    <Suspense>
      <Await resolve={footerPromise}>
        {(footer) => (
          <footer className="footer bg-[#000000] text-white">
            <div className="mx-auto w-full  px-4 md:px-8 lg:px-12">

              {/* Hashtag + video row (top-aligned) */}
              <div className="pt-8 md:pt-16 grid grid-cols-1 md:grid-cols-12 items-start gap-8 md:gap-10">
                {/* Left: Hashtag */}
                <h2
                  className="
                    md:col-span-7
                    text-[clamp(42px,6.5vw,120px)]
                    leading-[0.9] font-extrabold tracking-tight uppercase
                    overflow-hidden md:pr-8 lg:pr-12
                  "
                >
                  #THEWOUFF
                </h2>

                {/* Right: Video */}
                <div className="md:col-span-5 md:justify-self-end md:self-start w-full md:w-[min(560px,38vw)]">
                  <video
                    src={videoSrc}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    className="w-full aspect-video bg-black object-cover rounded-xl"
                  />
                </div>
              </div>

              {/* Social icons row (moved up) */}
              <div className="mt-1 md:mt-1 flex items-center gap-5 md:gap-10">
                <SocialButton ariaLabel="YouTube" href="#">
                  <YoutubeIcon className="h-7 w-7 md:h-8 md:w-8" />
                </SocialButton>
                <SocialButton ariaLabel="Instagram" href="#">
                  <InstagramIcon className="h-7 w-7 md:h-8 md:w-8" />
                </SocialButton>
                <SocialButton ariaLabel="TikTok" href="#">
                  <TiktokIcon className="h-7 w-7 md:h-8 md:w-8" />
                </SocialButton>
              </div>

              {/* Links + Newsletter (moved up, tighter gaps) */}
              <div className="mt-4 md:mt-6 grid grid-cols-1 gap-6 md:gap-8 md:grid-cols-12">
                {/* Left: menu */}
                <div className="md:col-span-6 lg:col-span-7 xl:col-span-6">
                  {footer?.menu && header.shop.primaryDomain?.url ? (
                    <FooterMenu
                      menu={footer.menu}
                      primaryDomainUrl={header.shop.primaryDomain.url}
                      publicStoreDomain={publicStoreDomain}
                    />
                  ) : (
                    <FooterMenu
                      menu={null}
                      primaryDomainUrl={header?.shop?.primaryDomain?.url ?? ''}
                      publicStoreDomain={publicStoreDomain}
                    />
                  )}
                </div>

                {/* Right: newsletter */}
                <div className="md:col-span-6 lg:col-span-5 xl:col-span-6">
                  <p className="max-w-xl text-sm md:text-base text-white/80">
                    Get Exclusive Early Access and Stay Informed About Product Updates, Events, and More!
                  </p>

                  <form
                    className="mt-4"
                    action="#"
                    method="post"
                    onSubmit={(e) => e.preventDefault()}
                  >
                    <div className="relative max-w-2xl">
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="Enter your email"
                        aria-label="Email address"
                        className="
                          peer w-full bg-transparent outline-none
                          placeholder:text-white/60
                          text-white
                          pb-3 md:pb-4
                          border-b border-white/30
                          focus:border-[#696969]
                          transition
                        "
                      />
                      <button
                        type="submit"
                        aria-label="Subscribe"
                        title="Subscribe"
                        className="
                          absolute right-0 bottom-[6px] md:bottom-[10px]
                          inline-flex items-center justify-center
                          rounded-full p-1
                          hover:scale-105 active:scale-95 transition
                          text-white hover:text-[#696969]
                        "
                      >
                        <ArrowRightIcon className="h-6 w-6 md:h-7 md:w-7" />
                      </button>
                    </div>
                    <div className="mt-2 h-px w-full bg-white/20" />
                  </form>
                </div>
              </div>

              <div className="pb-8 md:pb-10" />
            </div>
          </footer>
        )}
      </Await>
    </Suspense>
  );
}

/**
 * @param {{
 *   menu: FooterQuery['menu'];
 *   primaryDomainUrl: FooterProps['header']['shop']['primaryDomain']['url'];
 *   publicStoreDomain: string;
 * }}
 */
function FooterMenu({menu, primaryDomainUrl, publicStoreDomain}) {
  return (
    <nav
      className="
        footer-menu
        columns-2 md:columns-3
        gap-8 md:gap-12
        [column-fill:_balance]
      "
      role="navigation"
    >
      {(menu || FALLBACK_FOOTER_MENU).items.map((item) => {
        if (!item.url) return null;

        const url =
          item.url.includes('myshopify.com') ||
          item.url.includes(publicStoreDomain) ||
          item.url.includes(primaryDomainUrl)
            ? new URL(item.url).pathname
            : item.url;

        const isExternal = !url.startsWith('/');

        const baseClass =
          'inline-block w-full py-2 text-sm md:text-base text-white opacity-90 hover:opacity-100 transition';

        return isExternal ? (
          <a
            href={url}
            key={item.id}
            rel="noopener noreferrer"
            target="_blank"
            className={baseClass}
            style={activeLinkStyle({isActive: false, isPending: false})}
          >
            {item.title}
          </a>
        ) : (
          <NavLink
            end
            key={item.id}
            prefetch="intent"
            to={url}
            className={baseClass}
            style={activeLinkStyle}
          >
            {item.title}
          </NavLink>
        );
      })}
    </nav>
  );
}

const FALLBACK_FOOTER_MENU = {
  id: 'gid://shopify/Menu/199655620664',
  items: [
    {
      id: 'gid://shopify/MenuItem/461633060920',
      resourceId: 'gid://shopify/ShopPolicy/23358046264',
      tags: [],
      title: 'Privacy Policy',
      type: 'SHOP_POLICY',
      url: '/policies/privacy-policy',
      items: [],
    },
    {
      id: 'gid://shopify/MenuItem/461633093688',
      resourceId: 'gid://shopify/ShopPolicy/23358013496',
      tags: [],
      title: 'Refund Policy',
      type: 'SHOP_POLICY',
      url: '/policies/refund-policy',
      items: [],
    },
    {
      id: 'gid://shopify/MenuItem/461633126456',
      resourceId: 'gid://shopify/ShopPolicy/23358111800',
      tags: [],
      title: 'Shipping Policy',
      type: 'SHOP_POLICY',
      url: '/policies/shipping-policy',
      items: [],
    },
    {
      id: 'gid://shopify/MenuItem/461633159224',
      resourceId: 'gid://shopify/ShopPolicy/23358079032',
      tags: [],
      title: 'Terms of Service',
      type: 'SHOP_POLICY',
      url: '/policies/terms-of-service',
      items: [],
    },
  ],
};

/**
 * @param {{
 *   isActive: boolean;
 *   isPending: boolean;
 * }}
 */
function activeLinkStyle({isActive, isPending}) {
  return {
    fontWeight: isActive ? 'bold' : undefined,
    color: isPending ? 'rgba(255,255,255,0.7)' : '#ffffff',
  };
}

function SocialButton({children, href = '#', ariaLabel}) {
  return (
    <a
      href={href}
      aria-label={ariaLabel}
      target="_blank"
      rel="noreferrer"
      className="
        group inline-flex items-center justify-center
        rounded-full border border-white/40
        h-16 w-16 md:h-20 md:w-20
        transition hover:border-[#696969]
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#696969]/60
      "
    >
      <span className="text-white opacity-90 group-hover:opacity-100">
        {children}
      </span>
    </a>
  );
}

/** Inline SVGs (no dependency) */
function YoutubeIcon({className}) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M23.5 6.2a4.6 4.6 0 0 0-3.2-3.2C18.5 2.5 12 2.5 12 2.5s-6.5 0-8.3.5A4.6 4.6 0 0 0 .5 6.2 47 47 0 0 0 0 12a47 47 0 0 0 .5 5.8 4.6 4.6 0 0 0 3.2 3.2c1.8.5 8.3.5 8.3.5s6.5 0 8.3-.5a4.6 4.6 0 0 0 3.2-3.2A47 47 0 0 0 24 12a47 47 0 0 0-.5-5.8Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path d="M10 8.75v6.5l6-3.25-6-3.25Z" fill="currentColor" />
    </svg>
  );
}
function InstagramIcon({className}) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
    </svg>
  );
}
function TiktokIcon({className}) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M14 3v7.2a4.8 4.8 0 1 1-4.8 4.8V9.8"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14 5.5c1.4 2 3.4 3.2 5.6 3.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
function ArrowRightIcon({className}) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M4 12h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * @typedef {Object} FooterProps
 * @property {Promise<FooterQuery|null>} footer
 * @property {HeaderQuery} header
 * @property {string} publicStoreDomain
 */

/** @typedef {import('storefrontapi.generated').FooterQuery} FooterQuery */
/** @typedef {import('storefrontapi.generated').HeaderQuery} HeaderQuery */
