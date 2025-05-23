
import { JSX } from "react";
import HeroSlide from "./_components/slide-hero";
import { DatePickerDemo } from "./_components/date-picker";


export default function EventPage(): JSX.Element{
    return (
        <>
         <main>
            <HeroSlide/>
           <div className="py-10 flex justify-center">
                <h1 className="font-bold text-2xl text-center "><span className="text-red-700"><u>Ongoing</u></span> Events</h1>
           </div>

           <div className="flex items-center justify-between px-5">
            <div>
            <h1 className="font-semibold">Filter Date</h1>
            </div>
            <DatePickerDemo/>
           </div>
          <section>

          </section>
            </main>
        </>
    );
};

