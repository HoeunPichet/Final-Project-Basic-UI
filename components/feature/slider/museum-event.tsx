"use client"

import React, { FC, useState } from 'react';
import { useKeenSlider } from "keen-slider/react"
import MuseumEvent from '../card/museum-event';

const MuseumEventCarousel: FC = () => {
    const [currentSlide, setCurrentSlide] = React.useState(0)
    const [loaded, setLoaded] = useState(false)
    const [sliderRef, instanceRef] = useKeenSlider<HTMLDivElement>({
        initial: 0,
        loop: true,
        slideChanged(slider) {
            setCurrentSlide(slider.track.details.rel)
        },
        created() {
            setLoaded(true)
        },
    })

    const renderedItems = [];

    for (let i = 0; i < 5; i++) {
        renderedItems.push(
            <div key={i} className="keen-slider__slide w-full">
                <MuseumEvent />
            </div>
        );
    }

    return (
        <>
            <div ref={sliderRef} className="keen-slider flex w-full overflow-hidden">
                {renderedItems}
            </div>
            <div className="my-10 flex justify-center gap-2">
                {loaded && instanceRef.current && (
                    <div className="flex gap-4">
                        {[
                            ...Array(instanceRef.current.track.details.slides.length).keys(),
                        ].map((idx) => {
                            return (
                                <button
                                    key={idx}
                                    onClick={() => {
                                        instanceRef.current?.moveToIdx(idx)
                                    }}
                                    className={`w-3 h-3 rounded-full cursor-pointer ${currentSlide === idx ? "bg-primary-700 hover:bg-primary-800" : "bg-slate-light-hover hover:bg-slate-dark"}`}
                                ></button>
                            )
                        })}
                    </div>
                )}
            </div>
        </>
    );
};

export default MuseumEventCarousel;
