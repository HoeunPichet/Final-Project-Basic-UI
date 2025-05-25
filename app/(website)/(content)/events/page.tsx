
import { JSX } from "react";
import HeroSlide from "./_components/slide-hero";
import { DatePickerDemo } from "./_components/date-picker";
import EventCardComponent from "./_components/event-card";
import PaginationComponent from "./_components/pagination";
export default function EventPage(): JSX.Element{
    return (
        <>
         <main>
            <HeroSlide/>
           <div className="py-10 flex justify-center">
                <h1 className="font-bold text-2xl text-center "><span className="text-red-700"><u>Ongoing</u></span> Events</h1>
           </div>

           <div className="flex items-center justify-between pd-screen">
            <div>
            <h1 className="font-semibold">Filter Date</h1>
            </div>
            <DatePickerDemo/>
           </div>
          <section className="grid grid-cols-3 gap-x-7 pd-screen">
        <EventCardComponent/>
        <EventCardComponent/>
        <EventCardComponent/>
        <EventCardComponent/>
        <EventCardComponent/>
        <EventCardComponent/>
          </section>
             <div className="flex mt-10 items-center justify-between pd-screen">
            <div>
            <h1 className="text-red-500">60 of 260 results</h1>
            </div>
            <PaginationComponent/>
           </div>
                  <div className="py-10 flex justify-center">
                <h1 className="font-bold text-2xl text-center "><span className="text-red-700"><u>Coming Soon</u></span> Events</h1>
           </div>
                      <div className="flex items-center justify-between pd-screen">
            <div>
            <h1 className="font-semibold">Filter Date</h1>
            </div>
            <DatePickerDemo/>
           </div>

                <section className="grid grid-cols-3 gap-x-7 pd-screen">
        <EventCardComponent/>
        <EventCardComponent/>
        <EventCardComponent/>
        <EventCardComponent/>
        <EventCardComponent/>
        <EventCardComponent/>
          </section>
          
            </main>
        </>
    );
};
