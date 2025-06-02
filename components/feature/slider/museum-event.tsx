"use client"

import React, { FC, useState } from 'react';
import { useKeenSlider, KeenSliderPlugin } from "keen-slider/react"
import MuseumEvent from '../card/museum-event';

// 👇 Autoplay plugin
const Autoplay = (options = { interval: 2000 }): KeenSliderPlugin => (slider) => {
    let timeout: ReturnType<typeof setTimeout>
    let mouseOver = false

    function clearNextTimeout() {
        clearTimeout(timeout)
    }

    function nextTimeout() {
        clearTimeout(timeout)
        if (mouseOver) return
        timeout = setTimeout(() => {
            slider.next()
        }, options.interval)
    }

    slider.on("created", () => {
        slider.container.addEventListener("mouseover", () => {
            mouseOver = true
            clearNextTimeout()
        })
        slider.container.addEventListener("mouseout", () => {
            mouseOver = false
            nextTimeout()
        })
        nextTimeout()
    })

    slider.on("dragStarted", clearNextTimeout)
    slider.on("animationEnded", nextTimeout)
    slider.on("updated", nextTimeout)
}

const MuseumEventCarousel: FC = () => {
    const [currentSlide, setCurrentSlide] = React.useState(0)
    const [loaded, setLoaded] = useState(false)
    const [isLoading, setIsLoading] = useState(true)

    const [sliderRef, instanceRef] = useKeenSlider<HTMLDivElement>(
        {
            initial: 0,
            loop: true,
            slideChanged(slider) {
                setCurrentSlide(slider.track.details.rel)
            },
            created() {
                // eslint-disable-next-line @typescript-eslint/no-unused-expressions
                setLoaded(true),
                    // Simulate loading time for content
                    setTimeout(() => {
                        setIsLoading(false)
                    }, 800)
            },
        },
        [Autoplay({ interval: 3000 })] // 👈 Add the autoplay plugin here
    )

    const renderedItems = []
    for (let i = 0; i < 5; i++) {
        renderedItems.push(
            <div key={i} className="keen-slider__slide w-full">
                <MuseumEvent />
            </div>
        )
    }

    return (
        <>
            {isLoading && (
                <div className="h-120 bg-grey-100 animate-pulse w-full rounded-md"></div>
            )}

            <div ref={sliderRef} className={`keen-slider flex w-full overflow-hidden ${isLoading ? "opacity-0" : "opacity-100"}`}>
                {renderedItems}
            </div>
            <div className="my-10 flex justify-center gap-2">
                {loaded && instanceRef.current && (
                    <div className="flex gap-4">
                        {[...Array(instanceRef.current.track.details.slides.length).keys()].map((idx) => (
                            <button
                                key={idx}
                                onClick={() => {
                                    instanceRef.current?.moveToIdx(idx)
                                }}
                                className={`w-3 h-3 rounded-full cursor-pointer ${currentSlide === idx
                                    ? "bg-primary-700 hover:bg-primary-800"
                                    : "bg-slate-light-hover hover:bg-slate-dark"
                                    }`}
                            ></button>
                        ))}
                    </div>
                )}
            </div>
        </>
    )
}

export default MuseumEventCarousel
