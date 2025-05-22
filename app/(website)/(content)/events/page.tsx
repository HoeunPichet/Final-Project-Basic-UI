
import { JSX } from "react";
import HeroSlide from "./_components/slide-hero";

export default function EventPage(): JSX.Element{
    return (
        <>
         <main>
            <HeroSlide/>
           <div className="py-10 flex justify-center">
                <h1 className="font-bold text-2xl text-center "><span className="text-red-700"><u>Ongoing</u></span> Events</h1>
           </div>

           <div>
            <div>
            <h1>Filter Date</h1>
            </div>
           </div>
            </main>
        </>
    );
};

