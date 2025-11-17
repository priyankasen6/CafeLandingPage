import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function TimeHQLanding() {
    // Premium café images
    const heroImage = "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1600&q=80";

    const interiorImages = {
        barista: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800&q=80",
        lounge: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=800&q=80",
    };

    const rooftopSlider = [
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
        "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
        "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80",
        "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=800&q=80",
    ];

    const foodSlider = [
        "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80",
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80",
        "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80",
        "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&q=80",
        "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800&q=80",
    ];

    const eventsImage = "https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=800&q=80";

    return (
        <div className="min-h-screen text-gray-900 antialiased bg-gradient-to-br from-[#FFD6C0]/20 via-[#F7FFF7] to-[#4ECDC4]/10">
            {/* DYNAMIC HERO SECTION */}
            <header className="relative h-[45vh] lg:h-[50vh] flex items-center overflow-hidden">
                {/* Animated Gradient Background */}
                <div className="absolute inset-0 bg-animated-gradient"></div>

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
                                        <div className="font-semibold text-[#2F2F2F]">Your City</div>
                                        <div className="text-[#2F2F2F]/70">Prime Location</div>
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
                                        <div className="font-semibold text-[#2F2F2F]">4.5 Rating</div>
                                        <div className="text-[#2F2F2F]/70">1000+ Reviews</div>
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

            <main className="w-full max-w-6xl mx-auto px-6 lg:px-8 py-16">
                {/* ABOUT SECTION */}
                <section className="bg-gradient-to-br from-amber-50/95 via-orange-50/90 to-yellow-50/85 backdrop-blur-md rounded-3xl shadow-2xl p-10 lg:p-14 grid lg:grid-cols-2 gap-10 items-center mb-16 border border-amber-200/40">
                    <div>
                        <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">More Than Just a Café</h2>
                        <p className="text-lg text-gray-700 leading-relaxed mb-8">
                            Time Headquarters is crafted for those who love to pause life's rush and savor every moment.
                            A space where <span className="text-amber-700 font-semibold">luxury meets comfort</span>.
                        </p>
                        <div className="grid sm:grid-cols-2 gap-4">
                            <div className="flex items-start gap-3">
                                <span className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-400 rounded-full flex items-center justify-center text-white font-bold text-lg">✓</span>
                                <span className="text-gray-800">Premium Coffee</span>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-400 rounded-full flex items-center justify-center text-white font-bold text-lg">✓</span>
                                <span className="text-gray-800">Rooftop Dining</span>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-400 rounded-full flex items-center justify-center text-white font-bold text-lg">✓</span>
                                <span className="text-gray-800">Live Music</span>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-400 rounded-full flex items-center justify-center text-white font-bold text-lg">✓</span>
                                <span className="text-gray-800">Cozy Ambience</span>
                            </div>
                        </div>
                    </div>
                    <div className="rounded-2xl overflow-hidden shadow-xl">
                        <img
                            src={interiorImages.lounge}
                            alt="Time Headquarters cozy lounge interior"
                            className="w-full h-96 object-cover hover:scale-105 transition-transform duration-500"
                        />
                    </div>
                </section>

                {/* INTERIOR SECTION */}
                <section className="mt-16">
                    <div className="text-center mb-12">
                        <h3 className="text-4xl lg:text-5xl font-bold text-amber-100">Experience the Ambience</h3>
                        <p className="text-amber-200/80 mt-3 text-lg">Where every corner tells a story</p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="relative rounded-2xl overflow-hidden shadow-xl group">
                            <img
                                src={interiorImages.barista}
                                alt="Barista crafting coffee"
                                className="w-full h-96 object-cover group-hover:scale-110 transition-transform duration-700"
                            />
                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-gray-900/90 via-gray-900/50 to-transparent p-6">
                                <h4 className="text-white font-bold text-2xl">Crafted with Love</h4>
                                <p className="text-gray-200 text-sm mt-1">Every cup is a masterpiece</p>
                            </div>
                        </div>
                        <div className="relative rounded-2xl overflow-hidden shadow-xl group">
                            <img
                                src={interiorImages.lounge}
                                alt="Cozy interior"
                                className="w-full h-96 object-cover group-hover:scale-110 transition-transform duration-700"
                            />
                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-gray-900/90 via-gray-900/50 to-transparent p-6">
                                <h4 className="text-white font-bold text-2xl">Warm & Cozy</h4>
                                <p className="text-gray-200 text-sm mt-1">Your perfect escape</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ROOFTOP SLIDER */}
                <section className="mt-16 bg-gradient-to-br from-red-950 via-rose-950 to-red-900 rounded-3xl shadow-xl p-10">
                    <div className="text-center mb-8">
                        <h3 className="text-4xl lg:text-5xl font-bold text-red-50">Rooftop Dining</h3>
                        <p className="text-rose-100/80 mt-2 text-lg">Dine under the stars with breathtaking views</p>
                    </div>
                    <Swiper
                        modules={[Navigation, Pagination, Autoplay]}
                        spaceBetween={20}
                        slidesPerView={1}
                        navigation
                        pagination={{ clickable: true }}
                        autoplay={{ delay: 3000, disableOnInteraction: false }}
                        breakpoints={{
                            640: { slidesPerView: 2 },
                            1024: { slidesPerView: 3 },
                        }}
                        className="rooftop-slider"
                    >
                        {rooftopSlider.map((img, idx) => (
                            <SwiperSlide key={idx}>
                                <div className="rounded-2xl overflow-hidden shadow-lg">
                                    <img
                                        src={img}
                                        alt={`Rooftop view ${idx + 1}`}
                                        className="w-full h-80 object-cover hover:scale-105 transition-transform duration-500"
                                    />
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </section>

                {/* MENU SECTION */}
                <section id="menu" className="mt-16">
                    <div className="text-center mb-12">
                        <h3 className="text-4xl lg:text-5xl font-bold text-amber-100">Our Menu</h3>
                        <p className="mt-3 text-amber-200/80 text-lg">
                            A curated culinary experience
                        </p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="bg-gradient-to-br from-amber-50/95 via-orange-50/90 to-yellow-50/85 backdrop-blur-md rounded-2xl shadow-xl p-8 hover:shadow-2xl hover:scale-105 transition-all border border-amber-200/40">
                            <div className="text-5xl mb-4">☕</div>
                            <h4 className="font-bold text-2xl text-gray-900 mb-3">Coffee & Drinks</h4>
                            <p className="text-gray-700 mb-4">
                                Signature lattes, premium mocktails
                            </p>
                            <ul className="text-gray-800 space-y-2">
                                <li className="flex items-center gap-2">
                                    <span className="text-amber-600">•</span> Affogato Royale
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="text-amber-600">•</span> Espresso Blend
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="text-amber-600">•</span> Cold Brew Tonic
                                </li>
                            </ul>
                        </div>
                        <div className="bg-gradient-to-br from-orange-50/95 via-amber-50/90 to-yellow-50/85 backdrop-blur-md rounded-2xl shadow-xl p-8 hover:shadow-2xl hover:scale-105 transition-all border border-orange-200/40">
                            <div className="text-5xl mb-4">🍽️</div>
                            <h4 className="font-bold text-2xl text-gray-900 mb-3">All-day Dining</h4>
                            <p className="text-gray-700 mb-4">
                                Breakfast to dinner delights
                            </p>
                            <ul className="text-gray-800 space-y-2">
                                <li className="flex items-center gap-2">
                                    <span className="text-orange-600">•</span> Truffle Pasta
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="text-orange-600">•</span> Grilled Sandwich
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="text-orange-600">•</span> Berry Pancakes
                                </li>
                            </ul>
                        </div>
                        <div className="bg-gradient-to-br from-yellow-50/95 via-amber-50/90 to-orange-50/85 backdrop-blur-md rounded-2xl shadow-xl p-8 hover:shadow-2xl hover:scale-105 transition-all border border-yellow-200/40">
                            <div className="text-5xl mb-4">🧁</div>
                            <h4 className="font-bold text-2xl text-gray-900 mb-3">Desserts</h4>
                            <p className="text-gray-700 mb-4">
                                Freshly baked daily
                            </p>
                            <ul className="text-gray-800 space-y-2">
                                <li className="flex items-center gap-2">
                                    <span className="text-amber-600">•</span> Almond Croissant
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="text-amber-600">•</span> Caramel Tart
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="text-amber-600">•</span> Chocolate Dome
                                </li>
                            </ul>
                        </div>
                    </div>
                </section>

                {/* FOOD SLIDER */}
                <section className="mt-16 bg-gradient-to-br from-amber-50/95 via-orange-50/90 to-yellow-50/85 backdrop-blur-md rounded-3xl shadow-2xl p-10 border border-amber-200/40">
                    <div className="text-center mb-8">
                        <h3 className="text-4xl lg:text-5xl font-bold text-gray-900">Signature Creations</h3>
                        <p className="text-gray-700 mt-2 text-lg">Every plate is a work of art</p>
                    </div>
                    <Swiper
                        modules={[Navigation, Pagination, Autoplay]}
                        spaceBetween={20}
                        slidesPerView={1}
                        navigation
                        pagination={{ clickable: true }}
                        autoplay={{ delay: 3500, disableOnInteraction: false }}
                        breakpoints={{
                            640: { slidesPerView: 2 },
                            1024: { slidesPerView: 3 },
                        }}
                        className="food-slider"
                    >
                        {foodSlider.map((img, idx) => (
                            <SwiperSlide key={idx}>
                                <div className="rounded-2xl overflow-hidden shadow-lg">
                                    <img
                                        src={img}
                                        alt={`Food item ${idx + 1}`}
                                        className="w-full h-80 object-cover hover:scale-105 transition-transform duration-500"
                                    />
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                    <div className="mt-8 text-center">
                        <a
                            className="inline-block px-8 py-4 rounded-full bg-gradient-to-r from-amber-600 to-orange-600 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all"
                            href="#"
                        >
                            View Full Menu
                        </a>
                    </div>
                </section>

                {/* EVENTS SECTION */}
                <section className="mt-16 bg-gradient-to-br from-orange-50/95 via-amber-50/90 to-yellow-50/85 backdrop-blur-md rounded-3xl shadow-2xl p-10 grid lg:grid-cols-2 gap-10 items-center border border-orange-200/40">
                    <div>
                        <h3 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">Live Music & Events</h3>
                        <p className="text-lg text-gray-600 leading-relaxed mb-6">
                            More than just a café — it's where memories are made
                        </p>
                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <span className="text-3xl">🎵</span>
                                <span className="text-gray-700 text-lg">Live acoustic nights</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="text-3xl">🎂</span>
                                <span className="text-gray-700 text-lg">Birthday celebrations</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="text-3xl">🎮</span>
                                <span className="text-gray-700 text-lg">Board games & fun</span>
                            </div>
                        </div>
                    </div>
                    <div className="rounded-2xl overflow-hidden shadow-xl">
                        <img
                            src={eventsImage}
                            alt="Live music and events"
                            className="w-full h-96 object-cover hover:scale-105 transition-transform duration-500"
                        />
                    </div>
                </section>

                {/* FEATURES */}
                <section className="mt-16 grid sm:grid-cols-3 gap-6">
                    <div className="bg-gradient-to-br from-amber-50/95 via-orange-50/90 to-yellow-50/85 backdrop-blur-md rounded-2xl shadow-xl p-8 text-center hover:shadow-2xl hover:scale-105 transition-all border border-amber-200/40">
                        <div className="text-5xl mb-4">📶</div>
                        <h4 className="font-bold text-xl text-gray-900">Free WiFi</h4>
                        <p className="mt-2 text-gray-700">Fast & reliable</p>
                    </div>
                    <div className="bg-gradient-to-br from-orange-50/95 via-amber-50/90 to-yellow-50/85 backdrop-blur-md rounded-2xl shadow-xl p-8 text-center hover:shadow-2xl hover:scale-105 transition-all border border-orange-200/40">
                        <div className="text-5xl mb-4">🐾</div>
                        <h4 className="font-bold text-xl text-gray-900">Pet Friendly</h4>
                        <p className="mt-2 text-gray-700">Pets welcome</p>
                    </div>
                    <div className="bg-gradient-to-br from-yellow-50/95 via-amber-50/90 to-orange-50/85 backdrop-blur-md rounded-2xl shadow-xl p-8 text-center hover:shadow-2xl hover:scale-105 transition-all border border-yellow-200/40">
                        <div className="text-5xl mb-4">🎉</div>
                        <h4 className="font-bold text-xl text-gray-900">Private Events</h4>
                        <p className="mt-2 text-gray-700">Celebrations</p>
                    </div>
                </section>

                {/* REVIEWS */}
                <section className="mt-16 bg-gradient-to-br from-amber-50/95 via-orange-50/90 to-yellow-50/85 backdrop-blur-md p-10 rounded-3xl border border-amber-200/40 shadow-2xl">
                    <div className="text-center mb-10">
                        <h3 className="text-4xl lg:text-5xl font-bold text-gray-900">Guest Reviews</h3>
                        <div className="mt-4 flex items-center justify-center gap-3">
                            <div className="text-5xl font-bold text-amber-600">4.1 ★</div>
                            <div className="text-gray-700 text-lg">2,404 reviews</div>
                        </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                        <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 border-l-4 border-amber-500 shadow-lg">
                            <p className="text-gray-800 italic mb-3">
                                "Great Ambiance. Rooftop dining is their USP. Perfect for celebrations!"
                            </p>
                            <p className="text-sm text-amber-700 font-semibold">— Ayan Sharma</p>
                        </div>
                        <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 border-l-4 border-amber-500 shadow-lg">
                            <p className="text-gray-800 italic mb-3">
                                "Special ambiance, unique taste. The staff is friendly and attentive."
                            </p>
                            <p className="text-sm text-amber-700 font-semibold">— Vipul Kashiv</p>
                        </div>
                        <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 border-l-4 border-amber-500 shadow-lg">
                            <p className="text-gray-800 italic mb-3">
                                "Delicious food and perfect presentation! Beautiful rooftop atmosphere."
                            </p>
                            <p className="text-sm text-amber-700 font-semibold">— Preeti Ladani</p>
                        </div>
                        <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 border-l-4 border-gray-300 shadow-md">
                            <p className="text-gray-700 italic mb-3">
                                "Food quality needs improvement. Service was okay."
                            </p>
                            <p className="text-sm text-gray-600 font-semibold">— Dr. Saurabh Dubey</p>
                        </div>
                    </div>
                </section>

                {/* LOCATION */}
                <section className="mt-16 bg-gradient-to-br from-orange-50/95 via-amber-50/90 to-yellow-50/85 backdrop-blur-md rounded-3xl shadow-2xl p-10 grid lg:grid-cols-2 gap-10 items-center border border-orange-200/40">
                    <div>
                        <h3 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">Visit Us</h3>
                        <address className="not-italic text-gray-600 text-lg leading-relaxed mb-6">
                            Tower Square, 4th Floor<br />
                            Mahakal Sampann, Varah Mihir Marg<br />
                            Ujjain, Madhya Pradesh 456010
                        </address>
                        <a
                            href="https://maps.app.goo.gl/Di5nVx4jzihEmf2f7"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block px-8 py-4 rounded-full bg-gradient-to-r from-amber-600 to-orange-600 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all"
                        >
                            Get Directions
                        </a>
                    </div>
                    <div className="rounded-2xl overflow-hidden h-96 shadow-xl">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3667.5234567!2d75.78490000000001!3d23.1765!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3963037c35d6c7a7%3A0x123456789!2sTime%20Headquarters!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Time Headquarters Location"
                        ></iframe>
                    </div>
                </section>

                {/* CTA */}
                <section id="reserve" className="mt-16 mb-16 bg-gradient-to-br from-amber-600 via-orange-600 to-yellow-600 rounded-3xl p-12 text-center shadow-2xl">
                    <h3 className="text-4xl lg:text-5xl font-bold text-white mb-4">Experience Time</h3>
                    <p className="text-xl text-white/95 mb-8">
                        Where every moment becomes a memory
                    </p>
                    <div className="flex items-center justify-center gap-4 flex-wrap">
                        <a className="inline-block px-10 py-5 rounded-full bg-white text-amber-700 font-bold shadow-xl hover:shadow-2xl hover:scale-105 transition-all text-lg">
                            Reserve Your Table
                        </a>
                        <a
                            href="#menu"
                            className="inline-block px-10 py-5 rounded-full border-2 border-white text-white font-bold hover:bg-white hover:text-amber-700 transition-all text-lg"
                        >
                            View Menu
                        </a>
                    </div>
                </section>

                <footer className="text-center text-gray-500 pb-12">
                    <p className="text-sm">© {new Date().getFullYear()} Time Headquarters • Ujjain</p>
                </footer>
            </main>
        </div>
    );
}
