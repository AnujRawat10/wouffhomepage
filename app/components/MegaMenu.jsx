// "use client"
// import React from "react"
// import { useEffect, useRef, useState } from "react"
// import { gsap } from "gsap"

// const MegaMenu = ({ isOpen, onClose }) => {
//   const menuRef = useRef(null)
//   const overlayRef = useRef(null)
//   const menuItemsRef = useRef([])
//   const imageRef = useRef(null)
//   const [hoveredItem, setHoveredItem] = useState(null)

//   const menuItems = [
//     {
//       name: "SHOP",
//       image: "https://cdn.shopify.com/s/files/1/0936/1388/3707/files/DSC04905_copy_28a8abab-a0e2-4c95-828f-40113beba791.jpg?v=1754978988",
//     },
//     {
//       name: "FIND IN STORES",
//       image: "https://cdn.shopify.com/s/files/1/0936/1388/3707/files/DSC04853_copy_d4ad5663-4320-4925-8d9c-169f2ce05ab0.jpg?v=1754978988",
//     },
//     {
//       name: "ABOUT US",
//       image: "https://cdn.shopify.com/s/files/1/0936/1388/3707/files/DSC04898_copy_9169fcbd-4441-4f42-90c7-d774b87b2128.jpg?v=1754572627",
//     },
//     {
//       name: "TASTY TALKS",
//       image: "https://cdn.shopify.com/s/files/1/0936/1388/3707/files/DSC00943_copy_83be433a-7975-40ec-bf05-de41b2e7a085.jpg?v=1754572119",
//     },
//     {
//       name: "PROGRAMS",
//       image: "https://cdn.shopify.com/s/files/1/0936/1388/3707/files/DSC04687_copy_1f0b4ebd-b317-40e6-bb93-e505f2ab8ab2.jpg?v=1754571872",
//     },
//     {
//       name: "CONTACTS",
//       image: "https://cdn.shopify.com/s/files/1/0936/1388/3707/files/DSC02595_copy.jpg?v=1754978989",
//     },
//   ]

//   useEffect(() => {
//     if (isOpen) {
//       // Open animation
//       gsap.set(menuRef.current, { y: "-100%" })
//       gsap.set(overlayRef.current, { opacity: 0 })

//       const tl = gsap.timeline()

//       tl.to(overlayRef.current, {
//         opacity: 1,
//         duration: 0.3,
//         ease: "power2.out",
//       })
//         .to(menuRef.current, {
//           y: "0%",
//           duration: 0.8,
//           ease: "power3.out",
//         })
//         .fromTo(
//           menuItemsRef.current,
//           { opacity: 0, y: 30 },
//           {
//             opacity: 1,
//             y: 0,
//             duration: 0.6,
//             stagger: 0.1,
//             ease: "power2.out",
//           },
//           "-=0.4",
//         )

//       // Set default image
//       setHoveredItem(0)
//     } else if (menuRef.current && overlayRef.current) {
//       const tl = gsap.timeline({
//         onComplete: () => {
//           gsap.set(overlayRef.current, { display: "none" })
//         },
//       })

//       tl.to(menuItemsRef.current, {
//         opacity: 0,
//         y: -30, // Move items up when closing
//         duration: 0.4,
//         stagger: 0.05,
//         ease: "power2.in",
//       })
//         .to(
//           menuRef.current,
//           {
//             y: "-100%", // Slide up animation (reverse of opening)
//             duration: 0.8,
//             ease: "power3.in",
//           },
//           "-=0.2",
//         )
//         .to(
//           overlayRef.current,
//           {
//             opacity: 0,
//             duration: 0.3,
//             ease: "power2.in",
//           },
//           "-=0.6",
//         )
//     }
//   }, [isOpen])

//   const handleItemHover = (index) => {
//     setHoveredItem(index)

//     menuItemsRef.current.forEach((item, i) => {
//       if (i !== index && item) {
//         gsap.to(item, {
//           opacity: 0.4,
//           duration: 0.6, // Slower fade
//           ease: "power2.out",
//         })
//       }
//     })

//     if (menuItemsRef.current[index]) {
//       gsap.to(menuItemsRef.current[index], {
//         opacity: 1,
//         duration: 0.6,
//         ease: "power2.out",
//       })
//     }

//     if (imageRef.current) {
//       gsap.to(imageRef.current, {
//         opacity: 0,
//         duration: 0.4, // Slower fade out
//         ease: "power2.out",
//         onComplete: () => {
//           gsap.to(imageRef.current, {
//             opacity: 1,
//             duration: 0.6, // Slower fade in
//             ease: "power2.out",
//           })
//         },
//       })
//     }
//   }

//   const handleItemLeave = () => {
//     menuItemsRef.current.forEach((item) => {
//       if (item) {
//         gsap.to(item, {
//           opacity: 1,
//           duration: 0.6, // Slower reset
//           ease: "power2.out",
//         })
//       }
//     })
//   }

//   if (!isOpen) return null

//   return (
//     <>
//       <div
//         ref={overlayRef}
//         className="fixed inset-0 bg-black bg-opacity-50 z-40"
//         onClick={onClose}
//         style={{ display: isOpen ? "block" : "none" }}
//       />

//       <div ref={menuRef} className="fixed top-0 left-0 w-full h-screen bg-amber-50 z-50 flex">
//         <button
//           onClick={onClose}
//           className="bg-amber-50 rounded-4xl shadow-md border-amber-900 pointer absolute top-8 left-1/2 transform -translate-x-1/2 z-10 w-8 h-8 flex items-center justify-center hover:opacity-70 transition-opacity"
//         >
//           <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-amber-900">
//             <path
//               d="M15 5L5 15M5 5L15 15"
//               stroke="currentColor"
//               strokeWidth="2"
//               strokeLinecap="round"
//               strokeLinejoin="round"
//             />
//           </svg>
//         </button>

//         <div className="w-1/2 flex flex-col justify-center items-center space-y-8 leading-7">
//           {menuItems.map((item, index) => (
//             <div
//               key={item.name}
//               ref={(el) => (menuItemsRef.current[index] = el)}
//               className="cursor-pointer group text-center leading-7"
//               onMouseEnter={() => handleItemHover(index)}
//               onMouseLeave={handleItemLeave}
              
//             >
//               <h2 className="menu-items text-5xl  md:text-[9.5vh] leading-[1.2]  text-amber-900 hover:text-amber-700 transition-colors duration-300 ">
//                 {item.name}
//               </h2>
//             </div>
//           ))}
// <div className="flex mt-18 w-full max-w-md justify-between items-center">
//   <a
//     href="#"
//     className="text-amber-900 hover:text-amber-700 transition-colors text-lg font-medium"
//   >
//     YouTube
//   </a>
//   <a
//     href="#"
//     className="text-amber-900 hover:text-amber-700 transition-colors text-lg font-medium"
//   >
//     Instagram
//   </a>
//   <a
//     href="#"
//     className="text-amber-900 hover:text-amber-700 transition-colors text-lg font-medium"
//   >
//     TikTok
//   </a>
// </div>

//         </div>

//         <div className="w-1/2 relative overflow-hidden">
//           <img
//             ref={imageRef}
//             src={
//               hoveredItem !== null
//                 ? menuItems[hoveredItem].image
//                 : "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-WjDvVxXJmpGIarhGg7AU7l0buVyPxV.png"
//             }
//             alt="Menu visual"
//             className="w-full h-full object-cover"
//           />
//         </div>
//       </div>
//     </>
//   )
// }

// export default MegaMenu




"use client";
import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router"; // stay consistent with your app
import { gsap } from "gsap";

const MegaMenu = ({ isOpen, onClose }) => {
  const menuRef = useRef(null);
  const overlayRef = useRef(null);
  const menuItemsRef = useRef([]);
  const imageRef = useRef(null);
  const [hoveredItem, setHoveredItem] = useState(null);

  // Add "to" for each item -> your routes
  const menuItems = [
    {
      name: "SHOP",
      to: "/collections/all", // your collections list route
      image:
        "https://cdn.shopify.com/s/files/1/0936/1388/3707/files/DSC04905_copy_28a8abab-a0e2-4c95-828f-40113beba791.jpg?v=1754978988",
    },
    {
      name: "FIND IN STORES",
      to: "/stores", // your ($locale).stores.jsx page
      image:
        "https://cdn.shopify.com/s/files/1/0936/1388/3707/files/DSC04853_copy_d4ad5663-4320-4925-8d9c-169f2ce05ab0.jpg?v=1754978988",
    },
    {
      name: "ABOUT US",
      to: "/about", // your ($locale).about.jsx
      image:
        "https://cdn.shopify.com/s/files/1/0936/1388/3707/files/DSC04898_copy_9169fcbd-4441-4f42-90c7-d774b87b2128.jpg?v=1754572627",
    },
    {
      name: "TASTY TALKS",
      to: "/community", // your ($locale).community.jsx
      image:
        "https://cdn.shopify.com/s/files/1/0936/1388/3707/files/DSC00943_copy_83be433a-7975-40ec-bf05-de41b2e7a085.jpg?v=1754572119",
    },
    {
      name: "PROGRAMS",
      to: "/pages/programs", // if you have a CMS page route; adjust if needed
      image:
        "https://cdn.shopify.com/s/files/1/0936/1388/3707/files/DSC04687_copy_1f0b4ebd-b317-40e6-bb93-e505f2ab8ab2.jpg?v=1754571872",
    },
    {
      name: "CONTACTS",
      to: "/contact", // your ($locale).contact.jsx
      image:
        "https://cdn.shopify.com/s/files/1/0936/1388/3707/files/DSC02595_copy.jpg?v=1754978989",
    },
  ];

  useEffect(() => {
    if (isOpen) {
      gsap.set(menuRef.current, { height: "0vh" });
      gsap.set(overlayRef.current, { opacity: 0, display: "block" });

      const tl = gsap.timeline();
      tl.to(overlayRef.current, { opacity: 1, duration: 0.4, ease: "power2.out" })
        .to(menuRef.current, { height: "100vh", duration: 1.2, ease: "power3.inOut" })
        .fromTo(
          menuItemsRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.12, ease: "power2.out" },
          "-=0.5",
        );

      setHoveredItem(0);
    } else if (menuRef.current && overlayRef.current) {
      const tl = gsap.timeline({
        onComplete: () => gsap.set(overlayRef.current, { display: "none" }),
      });
      tl.to(menuItemsRef.current, {
        opacity: 0,
        y: -30,
        duration: 0.4,
        stagger: 0.05,
        ease: "power2.in",
      })
        .to(menuRef.current, { height: "0vh", duration: 0.8, ease: "power3.in" }, "-=0.2")
        .to(overlayRef.current, { opacity: 0, duration: 0.3, ease: "power2.in" }, "-=0.6");
    }
  }, [isOpen]);

  const handleItemHover = (index) => {
    setHoveredItem(index);

    menuItemsRef.current.forEach((item, i) => {
      if (i !== index && item) gsap.to(item, { opacity: 0.4, duration: 0.6, ease: "power2.out" });
    });
    if (menuItemsRef.current[index]) {
      gsap.to(menuItemsRef.current[index], { opacity: 1, duration: 0.6, ease: "power2.out" });
    }

    if (imageRef.current) {
      gsap.to(imageRef.current, {
        opacity: 0,
        duration: 0.4,
        ease: "power2.out",
        onComplete: () => gsap.to(imageRef.current, { opacity: 1, duration: 0.6, ease: "power2.out" }),
      });
    }
  };

  const handleItemLeave = () => {
    menuItemsRef.current.forEach((item) => {
      if (item) gsap.to(item, { opacity: 1, duration: 0.6, ease: "power2.out" });
    });
  };

  return (
    <>
      {/* Overlay */}
      <div
        ref={overlayRef}
        className="fixed inset-0 bg-black bg-opacity-60 z-40"
        onClick={onClose}
        style={{ display: "none" }}
      />

      {/* Menu */}
      <div
        ref={menuRef}
        className="fixed top-0 left-0 w-full bg-black text-white z-50 overflow-hidden flex"
        style={{ height: "0vh" }}
      >
        {/* Left: Items */}
        <div className="w-1/2 flex flex-col justify-center items-center space-y-8 leading-7">
          {menuItems.map((item, index) => (
            <Link
              key={item.name}
              to={item.to}
              onClick={onClose} // close menu on navigation
              ref={(el) => (menuItemsRef.current[index] = el)}
              className="cursor-pointer group text-center outline-none"
              onMouseEnter={() => handleItemHover(index)}
              onMouseLeave={handleItemLeave}
              onFocus={() => handleItemHover(index)}
            >
              <h2 className="menu-items text-5xl md:text-[9.5vh] leading-[1.2] text-white transition-colors duration-300 hover:text-[#696969]">
                {item.name}
              </h2>
            </Link>
          ))}

          {/* Socials */}
          <div className="flex mt-18 w-full max-w-md justify-between items-center">
            <a href="#" className="text-white/80 hover:text-[#696969] transition-colors text-lg font-medium">
              YouTube
            </a>
            <a href="#" className="text-white/80 hover:text-[#696969] transition-colors text-lg font-medium">
              Instagram
            </a>
            <a href="#" className="text-white/80 hover:text-[#696969] transition-colors text-lg font-medium">
              TikTok
            </a>
          </div>
        </div>

        {/* Right: Image */}
        <div className="w-1/2 relative overflow-hidden">
          <img
            ref={imageRef}
            src={hoveredItem !== null ? menuItems[hoveredItem].image : ""}
            alt="Menu visual"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </>
  );
};

export default MegaMenu;
