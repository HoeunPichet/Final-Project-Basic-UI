export default function MuseumDetailLoading() {
    return (
        <div className="min-h-screen flex flex-col animate-pulse">
            {/* Header Section */}
            <header className="grid w-full relative mb-16 sm:mb-20">
                {/* Banner Image */}
                <div className="w-full h-48 sm:h-64 md:h-80 lg:h-96 xl:h-105 bg-grey-100 relative">
                    <div className="absolute top-0 left-0 w-full h-full bg-black/30"></div>
                    
                    {/* Back Button */}
                    <div className="absolute top-3 left-3 sm:top-5 sm:left-5">
                        <div className="flex items-center gap-1 bg-white rounded-full px-3 py-2 sm:px-4 sm:py-2">
                            <div className="w-5 h-5 bg-grey-200 rounded"></div>
                            <div className="w-16 sm:w-24 h-4 bg-grey-200 rounded hidden sm:block"></div>
                        </div>
                    </div>
                    
                    {/* Header Content */}
                    <section className="container pd-screen grid gap-6 sm:gap-8 md:gap-10 lg:gap-12 absolute left-1/2 -translate-x-1/2 -bottom-6 sm:-bottom-8 md:-bottom-10 lg:-bottom-13">
                        {/* Museum Title */}
                        <div className="h-8 sm:h-10 md:h-12 lg:h-14 w-48 sm:w-64 md:w-80 lg:w-96 bg-grey-200 rounded-md mx-auto sm:mx-0"></div>
                        
                        {/* Museum Info Card */}
                        <div className="bg-white border-t-4 border-grey-200 px-4 sm:px-6 md:px-8 lg:px-10 shadow-600 h-auto sm:h-26 rounded-xl flex flex-col sm:flex-row items-center sm:items-center justify-between py-4 sm:py-0">
                            <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-5 w-full sm:w-auto">
                                {/* Museum Logo */}
                                <div className="h-16 w-16 bg-grey-200 rounded-md"></div>
                                
                                {/* Rating and Reviews */}
                                <div className="flex flex-col sm:flex-row items-center md:gap-2 lg:gap-5 sm:gap-1">
                                    {/* Star Rating */}
                                    <div className="flex items-center gap-1">
                                        <div className="flex gap-1">
                                            <div className="w-4 h-4 sm:w-5 sm:h-5 bg-grey-200 rounded"></div>
                                            <div className="w-4 h-4 sm:w-5 sm:h-5 bg-grey-200 rounded"></div>
                                            <div className="w-4 h-4 sm:w-5 sm:h-5 bg-grey-200 rounded"></div>
                                            <div className="w-4 h-4 sm:w-5 sm:h-5 bg-grey-200 rounded"></div>
                                            <div className="w-4 h-4 sm:w-5 sm:h-5 bg-grey-200 rounded"></div>
                                        </div>
                                    </div>
                                    
                                    {/* Rating Text */}
                                    <div className="flex items-center gap-1">
                                        <div className="w-8 h-4 bg-grey-200 rounded"></div>
                                        <div className="w-16 h-4 bg-grey-200 rounded"></div>
                                    </div>
                                </div>
                            </div>
                            
                            {/* Action Buttons */}
                            <div className="flex flex-col sm:flex-row gap-3 sm:gap-5 w-full sm:w-auto mt-4 sm:mt-0">
                                <div className="rounded-md w-full sm:w-32 md:w-36 h-10 sm:h-11 md:h-12 bg-grey-200"></div>
                                <div className="rounded-md w-full sm:w-32 md:w-36 h-10 sm:h-11 md:h-12 bg-grey-200"></div>
                            </div>
                        </div>
                    </section>
                </div>
            </header>
            
            {/* Main Content */}
            <main className="flex-1 w-full">
                <div className="container pd-screen mx-auto">
                    {/* Tabbar */}
                    <nav className="border-b border-grey-100 w-full">
                        <div className="flex gap-4 sm:gap-6 lg:gap-8 overflow-x-auto scrollbar-hide">
                            <div className="h-12 sm:h-14 lg:h-16 w-20 sm:w-24 lg:w-28 bg-grey-200 rounded-md flex-shrink-0"></div>
                            <div className="h-12 sm:h-14 lg:h-16 w-16 sm:w-20 lg:w-24 bg-grey-200 rounded-md flex-shrink-0"></div>
                            <div className="h-12 sm:h-14 lg:h-16 w-16 sm:w-20 lg:w-24 bg-grey-200 rounded-md flex-shrink-0"></div>
                            <div className="h-12 sm:h-14 lg:h-16 w-16 sm:w-20 lg:w-24 bg-grey-200 rounded-md flex-shrink-0"></div>
                        </div>
                    </nav>
                    
                    {/* Content Area */}
                    <div className="py-4 sm:py-6 lg:py-8">
                        <div className="bg-grey-200 w-full h-64 sm:h-80 md:h-96 lg:h-[500px] rounded-md"></div>
                    </div>
                </div>
            </main>
        </div>
    );
}
