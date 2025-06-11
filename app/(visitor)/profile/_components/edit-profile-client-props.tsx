"use client"
import { FC, useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Call, Camera, Key, User, Trash } from "iconsax-reactjs";
import Image from "next/image";
import { DatePicker } from "@/components/ui/date-picker";
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/ui/select";
import { SelectValue } from "@radix-ui/react-select";

interface UserData {
    fullName: string;
    email: string;
    contactNumber: string;
    gender: string;
    dob: string | null;
    profileImage: string;
}

interface EditProfileClientProps {
    userData: UserData;
    isGoogleUser: boolean;
    userEmail: string;
}

export const EditProfileClient: FC<EditProfileClientProps> = ({ 
    userData, 
    isGoogleUser, 
}) => {
    const [profileImage, setProfileImage] = useState<string>(userData.profileImage);
    const [isEditingProfile, setIsEditingProfile] = useState(false);
    const [isEditingPassword, setIsEditingPassword] = useState(false);

    const defaultImage = "https://github.com/shadcn.png";

    const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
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
        // Don't allow deleting Google profile image, revert to Google image
        if (isGoogleUser && userData.profileImage) {
            setProfileImage(userData.profileImage);
        } else {
            setProfileImage("");
        }
        const fileInput = document.getElementById('avatar-upload') as HTMLInputElement;
        if (fileInput) {
            fileInput.value = '';
        }
    };

    const handleProfileSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        
        try {
            // Handle profile update logic here
            const updateData = {
                fullName: formData.get('fullName'),
                contactNumber: formData.get('contactNumber'),
                gender: formData.get('gender'),
                profileImage: profileImage,
                // Add date handling if needed
            };

            console.log('Profile update:', updateData);
            
            // Call your API endpoint to update profile
            const response = await fetch('/api/profile/update', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(updateData),
            });

            if (response.ok) {
                alert('Profile updated successfully!');
                setIsEditingProfile(false);
                // Optionally refresh the page or update local state
                window.location.reload();
            } else {
                alert('Failed to update profile');
            }
        } catch (error) {
            console.error('Error updating profile:', error);
            alert('Error updating profile');
        }
    };

    const handlePasswordSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        
        // Don't allow password change for Google users
        if (isGoogleUser) {
            alert('Password changes are not available for Google accounts. Please manage your password through Google.');
            return;
        }
        
        const formData = new FormData(event.currentTarget);
        const currentPassword = formData.get('currentpassword');
        const newPassword = formData.get('newpassword');
        const confirmPassword = formData.get('confirmpassword');
        
        if (newPassword !== confirmPassword) {
            alert('New passwords do not match');
            return;
        }

        try {
            // Call your API endpoint to update password
            const response = await fetch('/api/profile/update-password', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    currentPassword,
                    newPassword,
                }),
            });

            if (response.ok) {
                alert('Password updated successfully!');
                setIsEditingPassword(false);
                // Clear form
                event.currentTarget.reset();
            } else {
                const error = await response.json();
                alert(error.message || 'Failed to update password');
            }
        } catch (error) {
            console.error('Error updating password:', error);
            alert('Error updating password');
        }
    };

    const isCustomImage = profileImage !== defaultImage && profileImage !== "" && 
                         (!isGoogleUser || profileImage !== userData.profileImage);

    return (
        <>
            {/* Profile Form */}
            <form onSubmit={handleProfileSubmit}>
                <h1 className="text-p2 text-primary-700 border-b-2 border-b-primary-700 w-fit mb-6">
                    Edit Profile
                </h1>
                
                <div className="flex justify-between items-start">
                    <div className="relative group">
                        <Image
                            src={profileImage || defaultImage}
                            width={200}
                            height={200}
                            alt="profile"
                            className="rounded-full w-36 h-36 object-cover"
                        />

                        {isCustomImage && (
                            <div className="absolute inset-0 bg-grey-900 bg-opacity-1 rounded-full opacity-0 group-hover:opacity-50 transition-opacity duration-200 flex items-center justify-center">
                                <button
                                    type="button"
                                    onClick={handleImageDelete}
                                    className="bg-red-600 text-white rounded-full p-3 cursor-pointer hover:bg-red-700 transition-colors"
                                    title={isGoogleUser ? "Reset to Google image" : "Remove image"}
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
                            className="hidden"
                            onChange={handleImageUpload}
                            disabled={!isEditingProfile}
                        />
                    </div>

                    <div className="flex flex-col justify-center gap-5 w-[40%]">
                        <div className="flex flex-col gap-2">
                            <Label htmlFor="fullName">Full Name</Label>
                            <Input
                                id="fullName"
                                name="fullName"
                                type="text"
                                defaultValue={userData.fullName}
                                startIcon={<User className="h-4 w-4 text-grey-400" />}
                                placeholder="Full Name"
                                disabled={!isEditingProfile}
                            />
                        </div>
                        <div className="flex flex-col gap-2">
                            <Label htmlFor="contactNumber">Phone Number</Label>
                            <Input
                                id="contactNumber"
                                name="contactNumber"
                                validationMode="number"
                                defaultValue={userData.contactNumber}
                                type="tel"
                                startIcon={<Call className="h-4 w-4 text-grey-400" />}
                                placeholder="Phone Number"
                                disabled={!isEditingProfile}
                            />
                        </div>
                    </div>

                    <div className="justify-center flex-col gap-5 flex w-[40%]">
                        <div className="flex flex-col gap-2">
                            <Label htmlFor="gender">Gender</Label>
                            <Select name="gender" disabled={!isEditingProfile} defaultValue={userData.gender}>
                                <SelectTrigger className="w-full">
                                    <SelectValue placeholder="Select Gender" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="male">Male</SelectItem>
                                    <SelectItem value="female">Female</SelectItem>
                                    <SelectItem value="other">Other</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="flex flex-col gap-2">
                            <Label htmlFor="dob">Date of Birth</Label>
                            <DatePicker
                                // disabled={!isEditingProfile}
                                // defaultValue={userData.dob ? new Date(userData.dob) : undefined}
                            />
                        </div>
                    </div>
                </div>

                <div className="flex justify-end gap-4 mt-6">
                    {!isEditingProfile ? (
                        <Button type="button" variant="outline" size="md" onClick={() => setIsEditingProfile(true)}>
                            Edit
                        </Button>
                    ) : (
                        <>
                            <Button type="button" variant="outline" size="md" onClick={() => setIsEditingProfile(false)}>
                                Cancel
                            </Button>
                            <Button type="submit" size="md">
                                Save Changes
                            </Button>
                        </>
                    )}
                </div>
            </form>

            {/* Security Form */}
            <form className="bg-white rounded-[10px] mt-6" onSubmit={handlePasswordSubmit}>
                <h1 className="text-p2 text-primary-700 border-b-2 border-b-primary-700 w-fit mb-6">Security</h1>
                <h2 className="text-s1 text-grey-900 mb-4">Change Password</h2>

                {isGoogleUser && (
                    <div className="bg-blue-50 border border-blue-200 rounded-md p-4 mb-4">
                        <p className="text-blue-800 text-sm">
                            You are signed in with Google. Password changes should be managed through your Google account.
                        </p>
                    </div>
                )}

                <div className="flex flex-col gap-4 justify-between items-start">
                    <div className="flex flex-col justify-center gap-5 w-full">
                        <div className="flex flex-col w-full gap-2">
                            <Label htmlFor="currentpassword">Current Password</Label>
                            <Input
                                id="currentpassword"
                                name="currentpassword"
                                type="password"
                                placeholder="Current Password"
                                startIcon={<Key className="h-4 w-4 text-grey-400" />}
                                togglePassword={true}
                                disabled={!isEditingPassword || isGoogleUser}
                            />
                        </div>
                    </div>

                    <div className="flex flex-col justify-center gap-6 w-full">
                        <div className="flex flex-col w-full gap-2">
                            <Label htmlFor="newpassword">New Password</Label>
                            <Input
                                id="newpassword"
                                name="newpassword"
                                type="password"
                                placeholder="New Password"
                                startIcon={<Key className="h-4 w-4 text-grey-400" />}
                                togglePassword={true}
                                disabled={!isEditingPassword || isGoogleUser}
                            />
                        </div>
                    </div>

                    <div className="flex flex-col justify-center gap-6 w-full">
                        <div className="flex flex-col w-full gap-2">
                            <Label htmlFor="confirmpassword">Confirm New Password</Label>
                            <Input
                                id="confirmpassword"
                                name="confirmpassword"
                                type="password"
                                placeholder="Confirm Password"
                                startIcon={<Key className="h-4 w-4 text-grey-400" />}
                                togglePassword={true}
                                disabled={!isEditingPassword || isGoogleUser}
                            />
                        </div>
                    </div>
                </div>

                <div className="flex justify-end mt-6 gap-4">
                    {!isEditingPassword ? (
                        <Button 
                            type="button" 
                            variant="outline" 
                            size="md" 
                            onClick={() => setIsEditingPassword(true)}
                            disabled={isGoogleUser}
                        >
                            Edit
                        </Button>
                    ) : (
                        <>
                            <Button type="button" variant="outline" size="md" onClick={() => setIsEditingPassword(false)}>
                                Cancel
                            </Button>
                            <Button type="submit" size="md" disabled={isGoogleUser}>
                                Save Changes
                            </Button>
                        </>
                    )}
                </div>
            </form>
        </>
    );
};