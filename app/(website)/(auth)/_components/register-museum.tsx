"use client"
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import FileUpload from "@/components/ui/upload-file";
import { Key, Sms, Building, ArrowLeft2 } from "iconsax-reactjs";
import Link from "next/link";
import { FC, useState, useEffect, useCallback, useTransition } from "react";
import { useForm, SubmitHandler, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { InputLocation } from "./input-location";
import { toast } from "sonner";

import {
    type MuseumRegistrationStep1Data,
    type MuseumRegistrationStep2Data,
    type CompleteMuseumRegistrationData,
    type LocationData,
    createRegistrationStep1Schema,
    createMuseumRegistrationStep2Schema
} from "../_lib/validators";
import { registerMuseumAction, uploadMuseumImageAction } from "@/action/auth/logo-museum-action";
import { useRouter } from "next/navigation";
import LoadingForm from "@/components/feature/loading/loading-form";
import { useTranslations } from "next-intl";
import { RequiredStar } from "@/components/feature/label/required-star";

interface RoleProps {
    role: "visitor" | "museum-owner" | "";
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const RegisterMuseumOwnerForm: FC<RoleProps> = ({ role }) => {

    const t = useTranslations("loginMuseumDetailPage")
    const museumRegistrationStep1Schema = createRegistrationStep1Schema(t)
    const museumRegistrationStep2Schema = createMuseumRegistrationStep2Schema(t);
    const [currentStep, setCurrentStep] = useState(1);
    const [defaultImage, setDefaultImage] = useState<{ url: string }[]>([]);
    const [isPending, startTransition] = useTransition();
    const router = useRouter();

    // Form hooks with Zod validation
    const step1Form = useForm<MuseumRegistrationStep1Data>({
        resolver: zodResolver(museumRegistrationStep1Schema),
        mode: "onChange",
        reValidateMode: "onChange",
        defaultValues: {
            museumName: "",
            email: "",
            password: "",
        }
    });

    const step2Form = useForm<MuseumRegistrationStep2Data>({
        resolver: zodResolver(museumRegistrationStep2Schema),
        mode: "onChange",
        reValidateMode: "onChange",
        defaultValues: {
            location: {
                address: "",
                coords: { lat: 0, lng: 0 }
            },
            description: "",
            museumImage: undefined,
        }
    });

    // Store form data to persist between steps
    const [formData, setFormData] = useState<Partial<CompleteMuseumRegistrationData>>({});

    // Handle file selection (no immediate upload)
    const handleFileSelection = useCallback((files: File[]) => {
        if (files.length === 0) return;
        const file = files[0]; // Take only the first file for single upload

        // Just update the form value without uploading
        step2Form.setValue('museumImage', [file], { shouldValidate: true });

        // Clear any previous default images since we have a new file
        setDefaultImage([]);
    }, [step2Form]);

    // Handle step 1 submission (going to next step)
    const onStep1Submit: SubmitHandler<MuseumRegistrationStep1Data> = useCallback((data) => {
        setFormData(prev => ({ ...prev, ...data }));
        setCurrentStep(2);
    }, []);

    // Handle step 2 submission using your museum registration service
    const onStep2Submit: SubmitHandler<MuseumRegistrationStep2Data> = useCallback(async (data) => {
        // Check if there are no images at all (following your concept)
        if (defaultImage.length === 0 && (!data.museumImage || data.museumImage.length === 0)) {
            step2Form.setError("museumImage", {
                type: "manual",
                message: "Museum logo is required"
            });
            return;
        }

        const completeData: CompleteMuseumRegistrationData = {
            ...formData as MuseumRegistrationStep1Data,
            ...data,
        };

        // Use transition for server action
        startTransition(async () => {
            try {
                // Get the image URL from defaultImage or upload new file
                let imageUrl = "";

                if (defaultImage.length > 0) {
                    // Use existing uploaded image
                    imageUrl = defaultImage[0].url;
                } else if (data.museumImage && data.museumImage.length > 0) {
                    // Upload new file
                    const fileToUpload = Array.isArray(data.museumImage) ? data.museumImage[0] : data.museumImage;

                    // Create FormData for upload
                    const uploadFormData = new FormData();
                    uploadFormData.append('file', fileToUpload);

                    const uploadResult = await uploadMuseumImageAction(uploadFormData);
                    if (uploadResult.success && uploadResult.data) {
                        imageUrl = uploadResult.data.fileUrl;
                    } else {
                        throw new Error(uploadResult.error || 'Image upload failed');
                    }
                }

                // Prepare data for your museum registration service
                const registrationData = {
                    museumName: completeData.museumName,
                    email: completeData.email,
                    password: completeData.password,
                    locationAddress: completeData.location.address,
                    latitude: completeData.location.coords.lat,
                    longitude: completeData.location.coords.lng,
                    description: completeData.description.trim(),
                    imageUrl: imageUrl, // Logo link from uploaded image
                };

                // Call server action that uses your registration service
                const result = await registerMuseumAction(registrationData);
                console.log("result", result)
                if (result?.data?.status === "CREATED") {
                    toast.success('message' in result && result.message ? result.message : "Museum registration completed successfully!");

                    // Reset forms and state
                    step1Form.reset();
                    step2Form.reset();
                    setFormData({});
                    setDefaultImage([]);
                    setCurrentStep(1);
                    router.push("")

                    // Navigate to OTP page with query parameters
                    const queryParams = new URLSearchParams({
                        email: result.data?.payload?.email,
                        // Add other relevant data you want to pass
                        ...(result?.data?.userId && { userId: result.data.userId.toString() }),
                        ...(result?.data?.token && { token: result.data.token })
                    });

                    router.push(`/register/otp?${queryParams.toString()}`);
                    // Optional: Redirect to success page or dashboard
                    // You can add redirect logic here

                } else {
                    toast.error(result?.data?.errors?.email || result?.data?.errors?.description || result?.data?.errors?.location || result?.error || "Registration failed. Please try again.");
                }

            } catch (error) {
                // console.error("❌ Client: Registration error:", error);
                const errorMessage = error instanceof Error ? error.message : 'Unknown error';
                toast.error(`Registration failed: ${errorMessage}`);
            }
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [formData, step1Form, step2Form, defaultImage]);

    // Handle back button click
    const handleBackClick = useCallback((e: { preventDefault: () => void; stopPropagation: () => void; }) => {
        e.preventDefault();
        e.stopPropagation();

        const currentStep2Data = step2Form.getValues();
        setFormData(prev => ({ ...prev, ...currentStep2Data }));

        setCurrentStep(1);
    }, [step2Form]);

    // Handle location selection from InputLocation component
    const handleLocationChange = useCallback((locationData: LocationData) => {
        step2Form.setValue('location', locationData, { shouldValidate: true });
    }, [step2Form]);

    // Load saved data when switching steps
    useEffect(() => {
        if (currentStep === 1 && formData.museumName) {
            step1Form.reset({
                museumName: formData.museumName || "",
                email: formData.email || "",
                password: formData.password || "",
            });
        }

        if (currentStep === 2) {
            step2Form.reset({
                location: formData.location || { address: "", coords: { lat: 0, lng: 0 } },
                description: formData.description || "",
                museumImage: formData.museumImage,
            });
        }
    }, [currentStep, formData, step1Form, step2Form]);

    // Step 1 - Personal Details Form
    const renderStep1 = () => (
        <form className="mx-auto md:w-xl max-w-mdb mt-20 sm:max-w-lg md:max-w-xl lg:max-w-2xl xl:max-w-3xl justify-content-center" onSubmit={step1Form.handleSubmit(onStep1Submit)}>
            <div className="flex flex-col gap-1">
                <h1 className="text-h4 lg:text-h4 text-primary-700">
                    {t("title")}
                </h1>
                <p className="text-p1 text-grey-900">
                    {t("subtitle")}
                </p>
            </div>

            <fieldset className="flex flex-col gap-6 sm:gap-8 mt-5 relative z-10 w-full">
                <div className="flex flex-col w-full gap-2">
                    <Label htmlFor="museumName">
                        {t("label1")}
                        <RequiredStar />
                    </Label>

                    <Input
                        id="museumName"
                        type="text"
                        startIcon={<Building className="h-5 w-5 text-grey-400" />}
                        placeholder={t("placeholder1")}
                        {...step1Form.register("museumName")}
                    />
                    {step1Form.formState.errors.museumName && (
                        <p className="text-red-500 text-sm">
                            {step1Form.formState.errors.museumName.message}
                        </p>
                    )}
                </div>

                <div className="flex flex-col w-full gap-2">
                    <Label htmlFor="email">
                        {t("label2")}
                        <RequiredStar />
                    </Label>
                    <Input
                        id="email"
                        type="email"
                        placeholder={t("placeholder2")}
                        startIcon={<Sms className="h-5 w-5 text-gray-400" />}
                        {...step1Form.register("email")}
                    />
                    {step1Form.formState.errors.email && (
                        <p className="text-red-500 text-sm">
                            {step1Form.formState.errors.email.message}
                        </p>
                    )}
                </div>

                <div className="flex flex-col w-full gap-2">
                    <Label htmlFor="password">
                        {t("label3")}
                        <RequiredStar />
                    </Label>
                    <Input
                        id="password"
                        type="password"
                        placeholder={t("placeholder3")}
                        startIcon={<Key className="h-5 w-5 text-gray-400" />}
                        togglePassword={true}
                        {...step1Form.register("password")}
                    />
                    {step1Form.formState.errors.password && (
                        <p className="text-red-500 text-sm">
                            {step1Form.formState.errors.password.message}
                        </p>
                    )}
                </div>

                <Button type="submit" disabled={!step1Form.formState.isValid || isPending}>
                    <span>{t("next")}</span>
                </Button>

                <div className="flex flex-col w-full gap-5">
                    <div className="flex items-center justify-center gap-2">
                        <span className="text-gray-900">
                            {t("already")}
                        </span>
                        <Link
                            href="/login"
                            className="text-red-700 hover:underline"
                        >
                            {t("login")}
                        </Link>
                    </div>
                    {/* <div className="flex flex-col gap-2">
                        <p className="text-s2 text-grey-900">
                            {t("continue")}
                        </p>
                        <LoginGoogleMuseumOwner role={role} />
                    </div> */}
                </div>
            </fieldset>
        </form>
    );

    // Step 2 - Museum Details Form with Your Registration Service
    const renderStep2 = () => (
        <div className="mx-auto md:w-xl mt-10 w-full z-100 max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl xl:max-w-3xl justify-content-center">
            <div className="flex flex-col gap-2">
                <button
                    type="button"
                    onClick={handleBackClick}
                    className="flex items-center gap-2 text-grey-700 hover:text-grey-900 sm:mt-20 mt-20 md:mt-0 lg:mt-0 transition-colors cursor-pointer self-start mb-2 relative z-50 pointer-events-auto bg-transparent border-none p-2 -ml-2"
                    style={{ zIndex: 1000 }}
                >
                    <ArrowLeft2 size={16} />
                    <span>{t("back")}</span>
                </button>
                <h1 className="text-h4 lg:text-h4 text-primary-700">
                    {t("extraDetail")}
                </h1>
                <p className="text-p1 text-grey-900">
                    {t("enterDetails")}
                </p>
            </div>

            {/* Using React Hook Form with your registration service */}
            <form onSubmit={step2Form.handleSubmit(onStep2Submit)}>
                <fieldset className="flex flex-col gap-6 sm:gap-8 mt-5 relative z-10 w-full">
                    {/* Single Image Upload Component */}
                    <div className="flex flex-col w-full gap-2">
                        <Controller
                            control={step2Form.control}
                            name="museumImage"
                            // eslint-disable-next-line @typescript-eslint/no-unused-vars
                            render={({ field: { onChange }, fieldState: { error } }) => (
                                <FileUpload
                                    title={t("logo")}
                                    acceptedFileTypes="PNG, JPG, JPEG, and WEBP (MAX. 5MB)"
                                    multiple={false}
                                    maxFiles={1}
                                    maxFileSizeBytes={5 * 1024 * 1024}
                                    required={true}
                                    onFileUpload={(files) => {
                                        onChange(files);
                                        handleFileSelection(files);
                                    }}
                                />
                            )}
                        />

                        {step2Form.formState.errors.museumImage && (
                            <p className="text-red-500 text-sm">
                                {typeof step2Form.formState.errors.museumImage?.message === "string"
                                    ? step2Form.formState.errors.museumImage.message
                                    : `${t("images")}`}
                            </p>
                        )}
                    </div>

                    {/* Location Input */}
                    <div className="flex flex-col w-full gap-2">
                        <InputLocation
                            onLocationChange={handleLocationChange}
                            initialValue={step2Form.getValues('location')}
                        />
                        {step2Form.formState.errors.location && (
                            <p className="text-red-500 text-sm">
                                {step2Form.formState.errors.location.message ||
                                    step2Form.formState.errors.location.address?.message ||
                                    `${t("validLocation")}`}
                            </p>
                        )}
                    </div>

                    {/* Description */}
                    <div className="flex flex-col w-full gap-2">
                        <Label htmlFor="description">
                            {t("museumDescription")}
                            <RequiredStar />
                        </Label>
                        <Textarea
                            id="description"
                            placeholder={t("placeholder")}
                            className="border-1 border-grey-400"
                            {...step2Form.register("description")}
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
                        disabled={!step2Form.formState.isValid || isPending}
                    >
                        <span>{isPending ? <LoadingForm title={t("loading")} /> : `${t("button")}`}</span>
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
