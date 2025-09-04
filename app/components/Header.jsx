// import {Suspense} from 'react';
// import {Await, NavLink, useAsyncValue} from 'react-router';
// import {useAnalytics, useOptimisticCart} from '@shopify/hydrogen';
// import {useAside} from '~/components/Aside';
// import { useState, useRef, useEffect } from "react"
// import { gsap } from "gsap"
// import {MegaMenu} from "./MegaMenu"
// /**
//  * @param {HeaderProps}
//  */
// export function Header({header, isLoggedIn, cart, publicStoreDomain}) {
//   const {shop, menu} = header;

//     const [isMenuOpen, setIsMenuOpen] = useState(false)
//   const hamburgerRef = useRef(null)
//   const line1Ref = useRef(null)
//   const line2Ref = useRef(null)

//   const toggleMenu = () => {
//     setIsMenuOpen(!isMenuOpen)
//   }

//   useEffect(() => {
//     if (isMenuOpen) {
//       gsap.to(line1Ref.current, {
//         rotation: 45,
//         y: 3,
//         duration: 0.3,
//         ease: "power2.out",
//       })
//       gsap.to(line2Ref.current, {
//         rotation: -45,
//         y: -3,
//         duration: 0.3,
//         ease: "power2.out",
//       })
//     } else {
//       gsap.to(line1Ref.current, {
//         rotation: 0,
//         y: 0,
//         duration: 0.3,
//         ease: "power2.out",
//       })
//       gsap.to(line2Ref.current, {
//         rotation: 0,
//         y: 0,
//         duration: 0.3,
//         ease: "power2.out",
//       })
//     }
//   }, [isMenuOpen])

//   return (
//       <>
// <header className="fixed top-0 left-0 w-full bg-transparent z-[60] px-8 py-4">
//   <div className="flex items-center justify-between">
//     <a href="#" className="spylt-logo text-amber-900">
//       <img
//         src="https://cdn.shopify.com/s/files/1/0936/1388/3707/files/TRANSPARENT_BLACK_1_7b156a28-e52f-4573-bf7a-fc387ad3e929.png?v=1755512577"
//         alt="Logo"
//         className="h-6 max-w-36"
//       />
//     </a>

//     <button
//       ref={hamburgerRef}
//       onClick={toggleMenu}
//       className="flex flex-col items-center justify-center w-8 h-8 space-y-2 group absolute left-1/2 transform -translate-x-1/2 z-[70] cursor-pointer"
//     >
//       <div
//         ref={line1Ref}
//         className="w-8 h-0.5 bg-amber-900 transition-colors group-hover:bg-amber-700 origin-center"
//       />
//       <div
//         ref={line2Ref}
//         className="w-8 h-0.5 mt-1 bg-amber-900 transition-colors group-hover:bg-amber-700 origin-center"
//       />
//     </button>

//     <button className="menu-text bg-amber-900 text-white px-6 py-2 rounded-full hover:bg-amber-600 transition-colors duration-300 text-sm tracking-wider cursor-pointer font-CustomFont">
//       FIND IN STORES
//     </button>
//   </div>
// </header>


//       <MegaMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
//     </>
//   );
// }

// /**
//  * @param {{
//  *   menu: HeaderProps['header']['menu'];
//  *   primaryDomainUrl: HeaderProps['header']['shop']['primaryDomain']['url'];
//  *   viewport: Viewport;
//  *   publicStoreDomain: HeaderProps['publicStoreDomain'];
//  * }}
//  */
// export function HeaderMenu({
//   menu,
//   primaryDomainUrl,
//   viewport,
//   publicStoreDomain,
// }) {
//   const className = `header-menu-${viewport}`;
//   const {close} = useAside();

//   return (
//     <nav className={className} role="navigation">
//       {viewport === 'mobile' && (
//         <NavLink
//           end
//           onClick={close}
//           prefetch="intent"
//           style={activeLinkStyle}
//           to="/"
//         >
//           Home
//         </NavLink>
//       )}
//       {(menu || FALLBACK_HEADER_MENU).items.map((item) => {
//         if (!item.url) return null;

//         // if the url is internal, we strip the domain
//         const url =
//           item.url.includes('myshopify.com') ||
//           item.url.includes(publicStoreDomain) ||
//           item.url.includes(primaryDomainUrl)
//             ? new URL(item.url).pathname
//             : item.url;
//         return (
//           <NavLink
//             className="header-menu-item"
//             end
//             key={item.id}
//             onClick={close}
//             prefetch="intent"
//             style={activeLinkStyle}
//             to={url}
//           >
//             {item.title}
//           </NavLink>
//         );
//       })}
//     </nav>
//   );
// }

// /**
//  * @param {Pick<HeaderProps, 'isLoggedIn' | 'cart'>}
//  */
// function HeaderCtas({isLoggedIn, cart}) {
//   return (
//     <nav className="header-ctas" role="navigation">
//       <HeaderMenuMobileToggle />
//       <NavLink prefetch="intent" to="/account" style={activeLinkStyle}>
//         <Suspense fallback="Sign in">
//           <Await resolve={isLoggedIn} errorElement="Sign in">
//             {(isLoggedIn) => (isLoggedIn ? 'Account' : 'Sign in')}
//           </Await>
//         </Suspense>
//       </NavLink>
//       <SearchToggle />
//       <CartToggle cart={cart} />
//     </nav>
//   );
// }

// function HeaderMenuMobileToggle() {
//   const {open} = useAside();
//   return (
//     <button
//       className="header-menu-mobile-toggle reset"
//       onClick={() => open('mobile')}
//     >
//       <h3>☰</h3>
//     </button>
//   );
// }

// function SearchToggle() {
//   const {open} = useAside();
//   return (
//     <button className="reset" onClick={() => open('search')}>
//       Search
//     </button>
//   );
// }

// /**
//  * @param {{count: number | null}}
//  */
// function CartBadge({count}) {
//   const {open} = useAside();
//   const {publish, shop, cart, prevCart} = useAnalytics();

//   return (
//     <a
//       href="/cart"
//       onClick={(e) => {
//         e.preventDefault();
//         open('cart');
//         publish('cart_viewed', {
//           cart,
//           prevCart,
//           shop,
//           url: window.location.href || '',
//         });
//       }}
//     >
//       Cart {count === null ? <span>&nbsp;</span> : count}
//     </a>
//   );
// }

// /**
//  * @param {Pick<HeaderProps, 'cart'>}
//  */
// function CartToggle({cart}) {
//   return (
//     <Suspense fallback={<CartBadge count={null} />}>
//       <Await resolve={cart}>
//         <CartBanner />
//       </Await>
//     </Suspense>
//   );
// }

// function CartBanner() {
//   const originalCart = useAsyncValue();
//   const cart = useOptimisticCart(originalCart);
//   return <CartBadge count={cart?.totalQuantity ?? 0} />;
// }

// const FALLBACK_HEADER_MENU = {
//   id: 'gid://shopify/Menu/199655587896',
//   items: [
//     {
//       id: 'gid://shopify/MenuItem/461609500728',
//       resourceId: null,
//       tags: [],
//       title: 'Collections',
//       type: 'HTTP',
//       url: '/collections',
//       items: [],
//     },
//     {
//       id: 'gid://shopify/MenuItem/461609533496',
//       resourceId: null,
//       tags: [],
//       title: 'Blog',
//       type: 'HTTP',
//       url: '/blogs/journal',
//       items: [],
//     },
//     {
//       id: 'gid://shopify/MenuItem/461609566264',
//       resourceId: null,
//       tags: [],
//       title: 'Policies',
//       type: 'HTTP',
//       url: '/policies',
//       items: [],
//     },
//     {
//       id: 'gid://shopify/MenuItem/461609599032',
//       resourceId: 'gid://shopify/Page/92591030328',
//       tags: [],
//       title: 'About',
//       type: 'PAGE',
//       url: '/pages/about',
//       items: [],
//     },
//   ],
// };

// /**
//  * @param {{
//  *   isActive: boolean;
//  *   isPending: boolean;
//  * }}
//  */
// function activeLinkStyle({isActive, isPending}) {
//   return {
//     fontWeight: isActive ? 'bold' : undefined,
//     color: isPending ? 'grey' : 'black',
//   };
// }

// /** @typedef {'desktop' | 'mobile'} Viewport */
// /**
//  * @typedef {Object} HeaderProps
//  * @property {HeaderQuery} header
//  * @property {Promise<CartApiQueryFragment|null>} cart
//  * @property {Promise<boolean>} isLoggedIn
//  * @property {string} publicStoreDomain
//  */

// /** @typedef {import('@shopify/hydrogen').CartViewPayload} CartViewPayload */
// /** @typedef {import('storefrontapi.generated').HeaderQuery} HeaderQuery */
// /** @typedef {import('storefrontapi.generated').CartApiQueryFragment} CartApiQueryFragment */





























"use client"
// import React from "react"
import { useState, useRef, useEffect } from "react"
import { gsap } from "gsap"
import MegaMenu from "./MegaMenu"

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const hamburgerRef = useRef(null)
  const line1Ref = useRef(null)
  const line2Ref = useRef(null)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  useEffect(() => {
    if (isMenuOpen) {
      gsap.to(line1Ref.current, {
        rotation: 45,
        y: 3,
        duration: 0.3,
        ease: "power2.out",
      })
      gsap.to(line2Ref.current, {
        rotation: -45,
        y: -3,
        duration: 0.3,
        ease: "power2.out",
      })
    } else {
      gsap.to(line1Ref.current, {
        rotation: 0,
        y: 0,
        duration: 0.3,
        ease: "power2.out",
      })
      gsap.to(line2Ref.current, {
        rotation: 0,
        y: 0,
        duration: 0.3,
        ease: "power2.out",
      })
    }
  }, [isMenuOpen])

  return (
    <>
<header className="fixed top-0 left-0 w-full bg-transparent z-[60] px-8 py-4">
  <div className="flex items-center justify-between">
    <a href="#" className="spylt-logo text-amber-900">
      <img
        src="/logowhite.webp"
        alt="Logo"
        className="h-6 max-w-36"
      />
    </a>

   <button
  ref={hamburgerRef}
  onClick={toggleMenu}
  className="flex flex-col items-center justify-center w-8 h-8 space-y-2 group absolute left-1/2 transform -translate-x-1/2 z-[70] cursor-pointer"
>
  <div
    ref={line1Ref}
    className="w-8 h-0.5 bg-white transition-colors group-hover:bg-white/70 origin-center"
  />
  <div
    ref={line2Ref}
    className="w-8 h-0.5 mt-1 bg-white transition-colors group-hover:bg-white/70 origin-center"
  />
</button>



    <button
  className="menu-text text-white px-6 py-2 rounded-full
             bg-white/10 backdrop-blur-md border border-white/20
             hover:bg-white/20 hover:border-white/30
             transition-colors duration-300 text-sm tracking-wider
             cursor-pointer font-CustomFont shadow-lg shadow-black/10">
  FIND IN STORES
</button>
  </div>
</header>


      <MegaMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  )
}

export default Header
