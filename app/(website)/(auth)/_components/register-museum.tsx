"use client"
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Key, Sms, User, Building, Location } from "iconsax-reactjs";
import { Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FC, useState } from "react";

export const RegisterMuseumOwnerForm: FC = () => {
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState({
        // Step 1 - Personal Details
        fullname: "",
        email: "",
        password: "",
        // Step 2 - Museum Details
        museumName: "",
        museumAddress: "",
        phoneNumber: "",
        description: ""
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleNext = (e: React.FormEvent) => {
        e.preventDefault();
        if (currentStep < 2) {
            setCurrentStep(currentStep + 1);
        } else {
            // Handle final form submission
            console.log("Form submitted:", formData);
        }
    };

    const handleBack = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
        }
    };

    // Step 1 - Personal Details Form
    const renderStep1 = () => (
        <form className="mx-auto w-[33.5rem] justify-content-center" onSubmit={handleNext}>
            <div className="flex flex-col gap-1">
                <h1 className="text-h4 lg:text-h4 text-primary-700">
                    Personal Details
                </h1>
                <p className="text-p1 text-grey-900">
                    Enter your personal details to register
                </p>
            </div>

            <fieldset className="flex flex-col gap-8 mt-5 relative z-10 w-full">
                <div className="flex flex-col w-full gap-2">
                    <Label htmlFor="fullname">
                        Full Name
                    </Label>
                    <Input
                        id="fullname"
                        name="fullname"
                        type="text"
                        value={formData.fullname}
                        onChange={handleChange}
                        startIcon={<User className="h-5 w-5 text-gray-400" />}
                        placeholder="Full Name"
                     
                    />
                </div>
                <div className="flex flex-col w-full gap-2">
                    <Label htmlFor="email">
                        Email Address
                    </Label>
                    <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Email Address"
                        startIcon={<Sms className="h-5 w-5 text-gray-400" />}
                        
                    />
                </div>
                <div className="flex flex-col w-full gap-2">
                    <Label htmlFor="password">
                        Password
                    </Label>
                    <Input
                        id="password"
                        name="password"
                        type="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Enter password"
                        startIcon={<Key className="h-5 w-5 text-gray-400" />}
                        togglePassword={true}
                        
                    />
                </div>

                <Button type="submit">
                    <span>Next</span>
                </Button>

                <div className="flex flex-col w-full gap-5">
                    <div className="flex items-center justify-center gap-2">
                        <span className="text-gray-900">
                            Already have an account?
                        </span>
                        <Link
                            href="/login"
                            className="text-red-700 hover:underline"
                        >
                            Login
                        </Link>
                    </div>
                    <div className="flex flex-col gap-2">
                        <p className="text-s2 text-grey-900">
                            Or continue with
                        </p>
                        <button
                            type="button"
                            className="flex items-center justify-center gap-2 bg-white rounded-md border border-gray-400 px-4 py-2.5 hover:bg-gray-50 transition-colors"
                        >
                            <Image
                                src="/auth/google.png"
                                width={24}
                                height={24}
                                alt="Google"
                            />
                            <span className="font-medium text-gray-900">
                                Sign up with Google
                            </span>
                        </button>
                    </div>
                </div>
            </fieldset>
        </form>
    );

    // Step 2 - Museum Details Form
    const renderStep2 = () => (
        <form className="mx-auto w-[33.5rem] justify-content-center" onSubmit={handleNext}>
            <div className="flex flex-col gap-1">
                <h1 className="text-h4 lg:text-h4 text-primary-700">
                    Museum Details
                </h1>
                <p className="text-p1 text-grey-900">
                    Enter your museum information
                </p>
            </div>

            <fieldset className="flex flex-col gap-8 mt-5 relative z-10 w-full">
                <div className="flex flex-col w-full gap-2">
                    <Label htmlFor="museumName">
                        Museum Name
                    </Label>
                    <Input
                        id="museumName"
                        name="museumName"
                        type="text"
                        value={formData.museumName}
                        onChange={handleChange}
                        startIcon={<Building className="h-5 w-5 text-gray-400" />}
                        placeholder="Museum Name"
                        required
                    />
                </div>
                <div className="flex flex-col w-full gap-2">
                    <Label htmlFor="museumAddress">
                        Museum Address
                    </Label>
                    <Input
                        id="museumAddress"
                        name="museumAddress"
                        type="text"
                        value={formData.museumAddress}
                        onChange={handleChange}
                        placeholder="Museum Address"
                        startIcon={<Location className="h-5 w-5 text-gray-400" />}
                        required
                    />
                </div>
                <div className="flex flex-col w-full gap-2">
                    <Label htmlFor="phoneNumber">
                        Phone Number
                    </Label>
                    <Input
                        id="phoneNumber"
                        name="phoneNumber"
                        type="tel"
                        value={formData.phoneNumber}
                        onChange={handleChange}
                        placeholder="Phone Number"
                        startIcon={<Phone className="h-5 w-5 text-gray-400" />}
                        
                    />
                </div>
                <div className="flex flex-col w-full gap-2">
                    <Label htmlFor="description">
                        Museum Description
                    </Label>
                    <textarea
                        id="description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Brief description of your museum"
                        className="min-h-[100px] w-full rounded-md border border-gray-300 px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        
                    />
                </div>

                <div className="flex gap-4">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={handleBack}
                        className="flex-1"
                    >
                        <span>Back</span>
                    </Button>
                    <Button
                        type="submit"
                        className="flex-1"
                    >
                        <span>Register</span>
                    </Button>
                </div>
            </fieldset>
        </form>
    );

    return (
        <div>
            {/* Progress indicator */}
            <div className="flex justify-center mb-8">
                <div className="flex items-center space-x-4">
                    <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
                        currentStep >= 1 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
                    }`}>
                        1
                    </div>
                    <div className={`h-1 w-16 ${
                        currentStep >= 2 ? 'bg-blue-600' : 'bg-gray-200'
                    }`}></div>
                    <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
                        currentStep >= 2 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
                    }`}>
                        2
                    </div>
                </div>
            </div>

            {/* Render current step */}
            {currentStep === 1 && renderStep1()}
            {currentStep === 2 && renderStep2()}
        </div>
    );
};