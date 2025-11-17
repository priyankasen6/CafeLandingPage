import React from "react";

export default function HeroWithVideo() {
    const heroImage = "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1600&q=80";

    // Toggle between video and gradient: set useVideo to true to use video background
    const useVideo = false;
    const videoUrl = "/videos/cafe-hero.mp4"; // Place your video in public/videos/

    return (
        <header className="relative h-[45vh] lg:h-[50vh] flex items-center overflow-hidden">
            {/* Background - Video or Animated Gradient */}
            {useVideo ? (
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover"
                >
                    <source src={videoUrl} type="video/mp4" />
                </video>
            ) : (
                <div className="absolute inset-0 bg-animated-gradient"></div>
            )}

            {/* Subtle overlay for depth */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#2F2F2F]/10 via-transparent to-[#2F2F2F]/5"></div>

            {/* Content Container */}
            <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 items-center gap-8 lg:gap-12">
                    {/* Left Side - Text Content with glassmorphism */}
                    <div className="animate-fade-in max-w-xl bg-[#F7FFF7]/85 backdrop-blur-lg p-8 lg:p-10 rounded-3xl shadow-2xl border border-white/40">
                        <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight text-[#2F2F2F] mb-4 tracking-tight">
                            TIME HEADQUARTERS
                        </h1>
                        <p className="text-lg lg:text-xl text-[#FF6B6B] font-medium mb-3">
                            Where Time Slows, Taste Rises
                        </p>
                        <p className="text-base text-[#2F2F2F]/80 mb-8 leading-relaxed">
                            Premium Coffee • Signature Dishes • Fresh & Cozy Experience
                        </p>

                        {/* CTAs with new color scheme */}
                        <div className="flex flex-col sm:flex-row gap-4 mb-8">
                            <a
                                href="#menu"
                                className="inline-block px-8 py-4 rounded-full bg-[#FF6B6B] hover:bg-[#FF5252] text-white font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 text-center"
                            >
                                Explore Menu
                            </a>
                            <a
                                href="#reserve"
                                className="inline-block px-8 py-4 rounded-full border-2 border-[#4ECDC4] text-[#4ECDC4] font-semibold hover:bg-[#4ECDC4] hover:text-white transition-all duration-300 text-center"
                            >
                                Reserve Table
                            </a>
                        </div>

                        {/* Info Badges */}
                        <div className="flex flex-wrap gap-6 text-sm animate-fade-in-delay">
                            <div className="flex items-center gap-2">
                                <span className="text-2xl">📍</span>
                                <div>
                                    <div className="font-semibold text-[#2F2F2F]">Ujjain</div>
                                    <div className="text-[#2F2F2F]/70">Tower Square</div>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-2xl">⏰</span>
                                <div>
                                    <div className="font-semibold text-[#2F2F2F]">Open Daily</div>
                                    <div className="text-[#2F2F2F]/70">9 AM - 11 PM</div>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-2xl">⭐</span>
                                <div>
                                    <div className="font-semibold text-[#2F2F2F]">4.1 Rating</div>
                                    <div className="text-[#2F2F2F]/70">2,404 Reviews</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side - Dynamic Image with parallax effect */}
                    <div className="order-first lg:order-last animate-fade-in-delay">
                        <div className="rounded-3xl overflow-hidden shadow-2xl w-full h-64 sm:h-80 lg:h-96 border-4 border-white/30">
                            <img
                                src={heroImage}
                                alt="Time Headquarters - Premium Café Interior"
                                className="w-full h-full object-cover hover:scale-110 transition-transform duration-700 ease-out"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
