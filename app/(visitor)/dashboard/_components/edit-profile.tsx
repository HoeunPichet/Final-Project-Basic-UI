"use client"
import { FC } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Call, Sms, User, UserEdit, Woman } from "iconsax-reactjs";
import Image from "next/image";
import { DatePicker } from "@/components/feature/date/date-picker";

export const EditProfileForm: FC = () => {
    return (
        <form
            className="bg-white rounded-[10px] p-6"
        >
            <h1 className="text-p2 text-primary-700 border-b-2 border-b-primary-700 w-fit mb-6">Edit Profile</h1>
            <div className="flex justify-between items-start">
                <div className="relative">
                    <Image
                        src="https://i.pinimg.com/736x/5c/eb/d2/5cebd253b1b972f1ed5d5d68a12ae63b.jpg"
                        width={200}
                        height={200}
                        alt="profile"
                        className="rounded-full w-36 h-36 object-fit-cover"
                    />
                    <div className="p-2 bg-primary-700 w-fit rounded-full absolute bottom-3 right-0">
                        <UserEdit size={20} color="#FFFFFF"/>
                    </div>
                </div>
                <div className="flex flex-col justify-center gap-5 w-[40%]">
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="fullname">
                            Full Name
                        </Label>
                        <Input
                            id="fullname"
                            name="fullname"
                            type="fullname"
                            startIcon={<User className="h-5 w-5 text-gray-400" />}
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
                            type="phonenumber"
                            startIcon={<Call className="h-5 w-5 text-gray-400" />}
                            placeholder="Phone Number"
                        />
                    </div>    
                </div>
                 <div className="justify-center flex-col gap-5 flex w-[40%]">
                    <div className="flex flex-col  gap-2">
                        <Label htmlFor="gender">
                            Gender 
                        </Label>
                        <Input
                            id="gender"
                            name="gender"
                            type="gender"
                            startIcon={<Woman className="h-5 w-5 text-gray-400" />}
                            placeholder="Gender"
                        />
                    </div>    
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="date">
                            Date of Brith
                        </Label>
                         <DatePicker />
                    </div> 
                </div>
            </div>
            <div className="flex justify-end mt-6">
             <Button type="submit" variant={"outline"} size={"md"}>
                    Save Changes 
                </Button>
            </div>
        </form> 

    );
};