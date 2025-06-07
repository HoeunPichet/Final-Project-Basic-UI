"use client"
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import FileUpload from "@/components/ui/upload-file";
import { Key, Sms, Building, ArrowLeft2 } from "iconsax-reactjs";
import Image from "next/image";
import Link from "next/link";
import { FC, useState, useEffect, useCallback } from "react";
import { useForm, SubmitHandler, Controller } from "react-hook-form";
import { InputLocation } from "./input-location";

// Define form data types
interface Step1FormData {
    museumName: string;
    email: string;
    password: string;
}

interface Step2FormData {
    museumImage: File[]; // Changed from FileList to File[]
    location: string;
    description: string;
}

interface CompleteFormData extends Step1FormData, Step2FormData { }

export const RegisterMuseumOwnerForm: FC = () => {
    const [currentStep, setCurrentStep] = useState(1);

    console.log("🔍 Component rendered - Current Step:", currentStep);

    // Form hooks for each step
    const step1Form = useForm<Step1FormData>({
        mode: "onChange",
        defaultValues: {
            museumName: "",
            email: "",
            password: "",
        }
    });

    const step2Form = useForm<Step2FormData>({
        mode: "onChange",
        defaultValues: {
            museumImage: [], // Initialize as empty array
            location: "",
            description: "",
        }
    });

    // Store form data to persist between steps
    const [formData, setFormData] = useState<Partial<CompleteFormData>>({});

    // Handle step 1 submission (going to next step)
    const onStep1Submit: SubmitHandler<Step1FormData> = useCallback((data) => {
        console.log("✅ Step 1 data:", data);
        setFormData(prev => ({ ...prev, ...data }));
        setCurrentStep(2);
    }, []);

    // Handle step 2 submission (final submission)
    const onStep2Submit: SubmitHandler<Step2FormData> = useCallback(async (data) => {
        const completeData: CompleteFormData = {
            ...formData as Step1FormData,
            ...data,
        };
        console.log("✅ Complete form data:", completeData);
        
        // Create FormData for API submission
        const formDataToSubmit = new FormData();
        
        // Append text fields
        formDataToSubmit.append('museumName', completeData.museumName);
        formDataToSubmit.append('email', completeData.email);
        formDataToSubmit.append('password', completeData.password);
        formDataToSubmit.append('location', completeData.location);
        formDataToSubmit.append('description', completeData.description);
        
        // Append files
        completeData.museumImage.forEach((file, index) => {
            formDataToSubmit.append(`museumImage[${index}]`, file);
        });

        try {
            // Submit to your API
            const response = await fetch('/api/museum/register', {
                method: 'POST',
                body: formDataToSubmit,
            });
            
            if (response.ok) {
                alert("Registration completed successfully!");
                // Reset forms
                step1Form.reset();
                step2Form.reset();
                setFormData({});
                setCurrentStep(1);
            } else {
                alert("Registration failed. Please try again.");
            }
        } catch (error) {
            console.error("Registration error:", error);
            alert("Registration failed. Please try again.");
        }
    }, [formData, step1Form, step2Form]);

    // Handle back button click
    const handleBackClick = useCallback((e: { preventDefault: () => void; stopPropagation: () => void; }) => {
        e.preventDefault();
        e.stopPropagation();
        console.log("🔙 Back button clicked! Going from step 2 to step 1");
        
        // Save current step 2 form data before going back
        const currentStep2Data = step2Form.getValues();
        console.log("💾 Saving step 2 data:", currentStep2Data);
        setFormData(prev => ({ ...prev, ...currentStep2Data }));
        
        console.log("⬅️ Setting step to 1");
        setCurrentStep(1);
    }, [step2Form]);

    // Load saved data when switching steps
    useEffect(() => {
        console.log("🔄 useEffect triggered - Step:", currentStep, "FormData:", formData);
        
        if (currentStep === 1 && formData.museumName) {
            console.log("📝 Restoring step 1 data");
            step1Form.reset({
                museumName: formData.museumName || "",
                email: formData.email || "",
                password: formData.password || "",
            });
        }

        if (currentStep === 2) {
            console.log("📝 Restoring step 2 data");
            step2Form.reset({
                museumImage: formData.museumImage || [],
                location: formData.location || "",
                description: formData.description || "",
            });
        }
    }, [currentStep, formData, step1Form, step2Form]);

    // Step 1 - Personal Details Form
    const renderStep1 = () => (
        <form className="mx-auto w-[33.5rem] justify-content-center" onSubmit={step1Form.handleSubmit(onStep1Submit)}>
            <div className="flex flex-col gap-1">
                <h1 className="text-h4 lg:text-h4 text-primary-700">
                    Museum Details
                </h1>
                <p className="text-p1 text-grey-900">
                    Enter your personal details to register
                </p>
            </div>

            <fieldset className="flex flex-col gap-8 mt-5 relative z-10 w-full">
                <div className="flex flex-col w-full gap-2">
                    <Label htmlFor="museumName">
                        Museum Name
                    </Label>
                    <Input
                        id="museumName"
                        type="text"
                        startIcon={<Building className="h-5 w-5 text-grey-400" />}
                        placeholder="Museum Name"
                        {...step1Form.register("museumName", {
                            required: "Museum name is required",
                            minLength: {
                                value: 2,
                                message: "Museum name must be at least 2 characters"
                            }
                        })}
                    />
                    {step1Form.formState.errors.museumName && (
                        <p className="text-red-500 text-sm">
                            {step1Form.formState.errors.museumName.message}
                        </p>
                    )}
                </div>

                <div className="flex flex-col w-full gap-2">
                    <Label htmlFor="email">
                        Email Address
                    </Label>
                    <Input
                        id="email"
                        type="email"
                        placeholder="Email Address"
                        startIcon={<Sms className="h-5 w-5 text-gray-400" />}
                        {...step1Form.register("email", {
                            required: "Email is required",
                            pattern: {
                                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                message: "Invalid email address"
                            }
                        })}
                    />
                    {step1Form.formState.errors.email && (
                        <p className="text-red-500 text-sm">
                            {step1Form.formState.errors.email.message}
                        </p>
                    )}
                </div>

                <div className="flex flex-col w-full gap-2">
                    <Label htmlFor="password">
                        Password
                    </Label>
                    <Input
                        id="password"
                        type="password"
                        placeholder="Enter password"
                        startIcon={<Key className="h-5 w-5 text-gray-400" />}
                        togglePassword={true}
                        {...step1Form.register("password", {
                            required: "Password is required",
                            minLength: {
                                value: 8,
                                message: "Password must be at least 8 characters"
                            },
                            pattern: {
                                value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
                                message: "Password must contain at least one uppercase letter, one lowercase letter, and one number"
                            }
                        })}
                    />
                    {step1Form.formState.errors.password && (
                        <p className="text-red-500 text-sm">
                            {step1Form.formState.errors.password.message}
                        </p>
                    )}
                </div>

                <Button type="submit" disabled={!step1Form.formState.isValid}>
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

    // Step 2 - Museum Details Form with FileUpload Integration
    const renderStep2 = () => (
        <div className="mx-auto w-[33.5rem] justify-content-center">
            <div className="flex flex-col gap-2">
                <button
                    type="button"
                    onClick={handleBackClick}
                    className="flex items-center gap-2 text-grey-700 hover:text-grey-900 transition-colors cursor-pointer self-start mb-2 relative z-50 pointer-events-auto bg-transparent border-none p-2 -ml-2"
                    style={{ zIndex: 9999 }}
                >
                    <ArrowLeft2 size={16} className="black"/>
                    <span className="">Back</span>
                </button>
                <h1 className="text-h4 lg:text-h4 text-primary-700">
                    Extra Museum Details
                </h1>
                <p className="text-p1 text-grey-900">
                    Enter your details to register
                </p>
            </div>
            <form onSubmit={step2Form.handleSubmit(onStep2Submit)}>
                <fieldset className="flex flex-col gap-8 mt-5 relative z-10 w-full">
                    {/* FileUpload with Controller */}
                    <div className="flex flex-col w-full gap-2">
                        <Controller
                            name="museumImage"
                            control={step2Form.control}
                            rules={{ 
                                required: "Please upload at least one museum image",
                                validate: (files) => files.length > 0 || "Please upload at least one museum image"
                            }}
                            render={({ field }) => (
                                <FileUpload
                                    title="Museum Image"
                                    acceptedFileTypes="SVG, PNG, JPG or GIF (MAX. 800x400px)"
                                    required={true}
                                    onFileUpload={(files) => {
                                        field.onChange(files);
                                        console.log("Files uploaded:", files);
                                    }}
                                />
                            )}
                        />
                        {step2Form.formState.errors.museumImage && (
                            <p className="text-red-500 text-sm">
                                {step2Form.formState.errors.museumImage.message}
                            </p>
                        )}
                    </div>

                    {/* Location Input */}
                    <div className="flex flex-col w-full gap-2">
                        <Controller
                            name="location"
                            control={step2Form.control}
                            rules={{ required: "Location is required" }}
                            render={({ field }) => (
                                <InputLocation 

                                />
                            )}
                        />
                        {step2Form.formState.errors.location && (
                            <p className="text-red-500 text-sm">
                                {step2Form.formState.errors.location.message}
                            </p>
                        )}
                    </div>

                    {/* Description */}
                    <div className="flex flex-col w-full gap-2">
                        <Label htmlFor="description">
                            Museum Description
                        </Label>
                        <Textarea
                            id="description"
                            placeholder="Description..."
                            className="border-1 border-grey-400"
                            {...step2Form.register("description", {
                                required: "Description is required",
                                minLength: {
                                    value: 10,
                                    message: "Description must be at least 10 characters"
                                }
                            })}
                        />
                        {step2Form.formState.errors.description && (
                            <p className="text-red-500 text-sm">
                                {step2Form.formState.errors.description.message}
                            </p>
                        )}
                    </div>

                    <Button
                        type="submit"
                        className="w-full"
                        disabled={!step2Form.formState.isValid}
                    >
                        <span>Register</span>
                    </Button>
                </fieldset>
            </form>
        </div>
    );

    return (
        <div>
            {currentStep === 1 && renderStep1()}
            {currentStep === 2 && renderStep2()}
        </div>
    );
};