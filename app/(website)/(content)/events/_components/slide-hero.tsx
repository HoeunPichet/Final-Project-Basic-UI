"use client";

import React, { FC, useState } from "react";
import { useKeenSlider } from "keen-slider/react";
import HeroSection from "./hero-section";

const HeroSlide: FC = () => {
    const [currentSlide, setCurrentSlide] = React.useState(0);
    const [loaded, setLoaded] = useState(false);
    const [sliderRef, instanceRef] = useKeenSlider<HTMLDivElement>({
        initial: 0,
        loop: true,
        slideChanged(slider) {
            setCurrentSlide(slider.track.details.rel);
        },
        created() {
            setLoaded(true);
        },
    });

    const renderedItems = [];

    for (let i = 0; i < 5; i++) {
        renderedItems.push(
            <div key={i} className="keen-slider__slide w-full">
                <HeroSection />
            </div>
        );
    }

    return (
        <>
            <div className="relative">
                <div
                    ref={sliderRef}
                    className="keen-slider flex w-full overflow-hidden"
                >
                    {renderedItems}
                </div>
                
                {/* Left Arrow Button */}
                {loaded && instanceRef.current && (
                    <button
                        onClick={() => instanceRef.current?.prev()}
                        className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20  bg-opacity-50 hover:bg-opacity-75 text-white p-3 rounded-full transition-all duration-300"
                    >
                        <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M15 19l-7-7 7-7"
                            />
                        </svg>
                    </button>
                )}

                {/* Right Arrow Button */}
                {loaded && instanceRef.current && (
                    <button
                        onClick={() => instanceRef.current?.next()}
                        className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20   hover:bg-opacity-75 text-white p-3 rounded-full transition-all duration-300"
                    >
                        <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M9 5l7 7-7 7"
                            />
                        </svg>
                    </button>
                )}
            </div>
            
            <div className="my-10 flex justify-center gap-2">
                {loaded && instanceRef.current && (
                    <div className="flex gap-4">
                        {[
                            ...Array(
                                instanceRef.current.track.details.slides.length
                            ).keys(),
                        ].map((idx) => {
                            return (
                                <button
                                    key={idx}
                                    onClick={() => {
                                        instanceRef.current?.moveToIdx(idx);
                                    }}
                                    className={`w-3 h-3 rounded-full cursor-pointer ${
                                        currentSlide === idx
                                            ? "bg-primary-700 hover:bg-primary-800"
                                            : "bg-slate-light-hover hover:bg-slate-dark"
                                    }`}
                                ></button>
                            );
                        })}
                    </div>
                )}
            </div>
        </>
    );
};

export default HeroSlide;