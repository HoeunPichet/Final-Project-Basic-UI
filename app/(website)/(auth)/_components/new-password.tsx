"use client"
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Key } from "iconsax-reactjs";
import { FC, useState } from "react";

export const NewPasswordForm: FC = () => {
    const [formData, setFormData] = useState({
            email: "",
            password: ""
        });
        
        const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
            const { name, value } = e.target;
            setFormData(prev => ({
                ...prev,
                [name]: value
            }));
        };
        
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle login logic here
    };

    return (
        <form 
            onSubmit={handleSubmit}
            className="mx-auto w-[33.5rem] h-screen lg:mt-0 flex flex-col justify-center"
        >
            <fieldset className="flex flex-col gap-8 mt-5 relative z-10">

                <h2 className="text-2xl md:text-4xl text-red-700 font-bold">
                    New Password
                </h2>          
                <p  className="text-p1 text-grey-900">Please Enter Your New Password below</p> 
            
                <div className="flex flex-col w-full gap-2">
                    <Label htmlFor="password">
                        Password <span className="text-primary-500">*</span>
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
                        required
                    />
                    
                </div>
                <div className="flex flex-col w-full gap-2">
                    <Label htmlFor="password">
                        Confirm Password<span className="text-primary-500">*</span>
                    </Label>
                    <Input
                        id="newpassword"
                        name="newpassword"
                        type="newpassword"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Confirm Password"
                        startIcon={<Key className="h-5 w-5 text-gray-400" />}
                        togglePassword={true}
                        required
                    />
                </div>
               
                <Button
                    type="submit"
                >
                   Submit
                </Button>
            </fieldset>
        </form>
    );
};