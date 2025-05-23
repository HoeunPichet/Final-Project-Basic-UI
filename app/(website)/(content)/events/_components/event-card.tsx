import { Calendar } from "iconsax-reactjs";
import { JSX } from "react";
const EventCardComponent = (): JSX.Element => {
    return (
        <>
                <div className="mt-10 overflow-hidden shadow-lg rounded-md cursor-pointer">
                    <a href="#" />
                    <div className="relative">
                        <a href="#">
                            <div>
                                <h1 className="absolute font-bold text-3xl text-white mt-50 ml-5">
                                    International Museum Day
                                </h1>
                                <h1 className="absolute text-white mt-65 ml-5">
                                    A Global Celebration of Musuems and Their
                                    Impact
                                </h1>
                            </div>

                            <img
                                className="w-full"
                                src="https://th.bing.com/th/id/R.2af84134315f6df7564945919957e606?rik=RfdFqFsNy4%2fkIg&riu=http%3a%2f%2farchitizer-prod.imgix.net%2fmedia%2f1466454639646Screen_Shot_2016-06-20_at_4.30.05_PM.png%3fw%3d1680%26q%3d60%26auto%3dformat%2ccompress%26cs%3dstrip&ehk=33Zl5dOOGKU93sd8cnSU%2bCAhggpd%2bdY16dBjmKtGeto%3d&risl=&pid=ImgRaw&r=0"
                                alt="The museum card"
                            />
                        </a>
                    </div>
                    <div className="px-6 py-4 text-center">
                        <div>
                           <p className="text-gray-500 text-sm">
                            International Museum Day (IMD) is an annual event
                            held on May 18 . organized by the International
                            Council of the Museum (ICOM) in co...
                        </p>
                            </div>
                 
                            <div className="flex mt-5 px-1 gap-2 items-center text-center">
                      <Calendar className="[&>*]:stroke-primary-700" /> 
                        <h1> Date: <span className="font-bold text-red-700">Jun 12, 2025</span> - <span className="font-bold text-red-700">Jun13, 2025</span></h1>
                    </div>
                    </div>
                
                </div>
          
        </>
    );
};
export default EventCardComponent;
