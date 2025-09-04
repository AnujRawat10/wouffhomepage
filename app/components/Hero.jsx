import React from "react"

const Hero = () => {
  return (
    <section className="min-h-screen relative flex items-center justify-center overflow-hidden pt-20">
      {/* 🔥 Background Video */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover"
        src="https://cdn.shopify.com/videos/c/o/v/7bd82c92f0154c04b717834053c3a3a2.mp4"
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Overlay for contrast (optional) */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <div className="relative z-10 text-center px-8 max-w-4xl mt-[100px]">
        {/* <h1 className="hero-text text-6xl md:text-8xl lg:text-9xl text-white mb-6 font-black tracking-wider">
          FREAKING DELICIOUS
        </h1> */}
        {/* <div className="bg-slate-200 text-amber-900 px-8 py-4 inline-block mb-8 transform -rotate-1 shadow-2xl">
          <h2 className="hero-text text-4xl md:text-6xl font-black tracking-wider">
            PROTEIN + CAFFEINE
          </h2>
        </div> */}

        <p className="text-lg md:text-xl text-white mb-12 max-w-2xl mx-auto leading-relaxed font-medium">
  Live life to the fullest with SPYLT. Shatter boredom and embrace your inner kid with every
  deliciously smooth chug.
</p>

<button className="menu-text bg-[#27aae1] text-white px-12 py-4 rounded-full hover:bg-[#27aae1]/90 transition-all duration-300 text-lg tracking-wider transform hover:scale-105 font-black shadow-xl">
  CHUG A SPYLT
</button>

      </div>
    </section>
  )
}

export default Hero
