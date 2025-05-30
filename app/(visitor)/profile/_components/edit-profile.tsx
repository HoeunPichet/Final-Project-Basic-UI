"use client"
import { FC, useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Call, Camera, Key, User, Trash} from "iconsax-reactjs";
import Image from "next/image";
import { DatePicker } from "@/components/ui/date-picker";
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/ui/select";
import { SelectValue } from "@radix-ui/react-select";

export const EditProfileForm: FC = () => {
    const [profileImage, setProfileImage] = useState<string>("https://i.pinimg.com/736x/5c/eb/d2/5cebd253b1b972f1ed5d5d68a12ae63b.jpg");
    const defaultImage = "https://i.pinimg.com/736x/5c/eb/d2/5cebd253b1b972f1ed5d5d68a12ae63b.jpg";

    const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            // Check if file is an image
            if (file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    const result = e.target?.result as string;
                    setProfileImage(result);
                };
                reader.readAsDataURL(file);
            } else {
                alert('Please select a valid image file');
            }
        }
    };

    const handleImageDelete = () => {
        setProfileImage("");
        // Clear the file input
        const fileInput = document.getElementById('avatar-upload') as HTMLInputElement;
        if (fileInput) {
            fileInput.value = '';
        }
    };

    const isCustomImage = profileImage !== defaultImage && profileImage !== "";

    return (
        <>
            <form>
                <h1 className="text-p2 text-primary-700 border-b-2 border-b-primary-700 w-fit mb-6">Edit Profile</h1>
                <div className="flex justify-between items-start">
                    <div className="relative group">
                        <Image
                            src={profileImage || defaultImage}
                            width={200}
                            height={200}
                            alt="profile"
                            className="rounded-full w-36 h-36 object-cover"
                        />
                        
                        {/* Delete overlay - appears on hover with centered icon */}
                        {isCustomImage && (
                            <div className="absolute inset-0 bg-grey-900 bg-opacity-1 rounded-full opacity-0 group-hover:opacity-50 transition-opacity duration-200 flex items-center justify-center">
                                <button
                                    type="button"
                                    onClick={handleImageDelete}
                                    className="bg-red-600 text-white rounded-full p-3 cursor-pointer hover:bg-red-700 transition-colors"
                                    title="Remove image"
                                >
                                    <Trash className="w-4 h-4" />
                                </button>
                            </div>
                        )}
                        
                        <div className="p-2 w-fit rounded-full absolute bottom-3 right-0">
                            <label
                                htmlFor="avatar-upload"
                                className="absolute bottom-0 right-0 bg-primary-700 text-primary-foreground rounded-full p-2 cursor-pointer hover:bg-primary-800 transition-colors"
                            >
                                <Camera className="w-4 h-4" />
                            </label>
                        </div>
                        
                        <input
                            id="avatar-upload"
                            type="file"
                            accept="image/*"
                            defaultValue={""}
                            className="hidden"
                            onChange={handleImageUpload}
                        />
                    </div>
                    <div className="flex flex-col justify-center gap-5 w-[40%]">
                        <div className="flex flex-col gap-2">
                            <Label htmlFor="fullname">
                                Full Name
                            </Label>
                            <Input
                                id="fullname"
                                name="fullname"
                                type="text"
                                defaultValue={"Bunath smos"}
                                startIcon={<User className="h-4 w-4 text-grey-400" />}
                                placeholder="Full Name"
                            />
                        </div>
                        <div className="flex flex-col gap-2">
                            <Label htmlFor="phonenumber">
                                Phone Number
                            </Label>
                            <Input
                                id="phonenumber"
                                name="phonenumber"
                                validationMode="number"
                                defaultValue={"087270311"}
                                type="tel"
                                startIcon={<Call className="h-4 w-4 text-grey-400" />}
                                placeholder="Phone Number"
                            />
                        </div>
                    </div>
                    <div className="justify-center flex-col gap-5 flex w-[40%]">
                        <div className="flex flex-col gap-2">
                            <Label htmlFor="gender">
                                Gender
                            </Label>
                            <Select name="gender">
                                <SelectTrigger className="w-full">
                                    <SelectValue placeholder="Gender" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="male">Male</SelectItem>
                                    <SelectItem value="female">Female</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="flex flex-col gap-2">
                            <Label htmlFor="date">
                                Date of Birth
                            </Label>
                            <DatePicker />
                        </div>
                    </div>
                </div>
                <div className="flex justify-end mt-6">
                    <Button type="button"  variant={"outline"} size={"md"}>
                        Save Changes
                    </Button>
                </div>
            </form>
            <form className="bg-white rounded-[10px] mt-6">
                <h1 className="text-p2 text-primary-700 border-b-2 border-b-primary-700 w-fit mb-6">Security</h1>
                <h2 className="text-s1 text-grey-900 mb-4">Change Password</h2>
                <div className="flex flex-col gap-4 justify-between items-start">
                    <div className="flex flex-col justify-center gap-5 w-full">
                        <div className="flex flex-col w-full gap-2">
                            <Label htmlFor="currentpassword">
                                Current Password
                            </Label>
                            <Input
                                id="currentpassword"
                                name="currentpassword"
                                type="password"
                                placeholder="Current Password"
                                startIcon={<Key className="h-4 w-4 text-grey-400" />}
                                togglePassword={true}
                            />
                        </div>
                    </div>
                    <div className="flex flex-col justify-center gap-6 w-full">
                        <div className="flex flex-col w-full gap-2">
                            <Label htmlFor="newpassword">
                                New Password
                            </Label>
                            <Input
                                id="newpassword"
                                name="newpassword"
                                type="password"
                                placeholder="New Password"
                                startIcon={<Key className="h-4 w-4 text-grey-400" />}
                                togglePassword={true}
                            />
                        </div>
                    </div>
                    <div className="flex flex-col justify-center gap-6 w-full">
                        <div className="flex flex-col w-full gap-2">
                            <Label htmlFor="confirmpassword">
                                Confirm New Password
                            </Label>
                            <Input
                                id="confirmpassword"
                                name="confirmpassword"
                                type="password"
                                placeholder="Confirm Password"
                                startIcon={<Key className="h-4 w-4 text-grey-400" />}
                                togglePassword={true}
                            />
                        </div>
                    </div>
                </div>
                <div className="flex justify-end mt-6">
                    <Button type="button" variant={"outline"} size={"md"}>
                        Save Changes
                    </Button>
                </div>
            </form>
        </>
    );
};