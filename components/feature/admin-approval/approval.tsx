import React from 'react';
import Maincard from '../card/main-card';
import { Clock } from 'lucide-react';

const Approval = () => {
    return (
        <>
            <Maincard>
                <div className="flex flex-col items-center justify-center p-8 min-h-[80vh]">
                    {/* Animated Icon Container */}
                    <div className="relative mb-8">
                        <div className="w-24 h-24 bg-gradient-to-br from-primary-50 to-primary-200 rounded-full flex items-center justify-center shadow-lg animate-pulse">
                            <Clock className="w-12 h-12 text-primary-700" />
                        </div>
                        {/* Animated ring */}
                        <div className="absolute inset-0 w-24 h-24 border-4 border-primary-200 rounded-full animate-ping opacity-20"></div>
                        <div className="absolute inset-2 w-20 h-20 border-2 border-primary-300 rounded-full animate-ping opacity-30" style={{ animationDelay: '1s' }}></div>
                    </div>

                    {/* Main Content */}
                    <div className="text-center max-w-2xl mx-auto space-y-6">
                        <div className="space-y-3">
                            <h1 className="text-2xl sm:text-3xl font-bold text-grey-900 leading-tight">
                                Waiting for Admin Approval
                            </h1>
                            <div className="w-16 h-1 bg-gradient-to-r from-primary-400 to-primary-600 mx-auto rounded-full"></div>
                        </div>

                        <p className="text-lg text-grey-700 leading-relaxed">
                            Your museum profile is currently under review by our administrative team.
                            We&apos;re carefully examining your submission to ensure everything meets our standards.
                        </p>
                    </div>
                </div>
            </Maincard>
        </>
    );
};

export default Approval;
