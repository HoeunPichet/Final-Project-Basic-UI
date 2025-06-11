// Server Component - handles session and initial data
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { EditProfileClient } from "./edit-profile-client-props";

export const EditProfileForm = async () => {
    const session = await auth();

    // Redirect to login if not authenticated
    if (!session) {
        redirect("/login");
    }

    // Determine if user is Google user
    const isGoogleUser = !!(session.user?.email && session.user?.image && 
                        session.user.image.includes('googleusercontent.com'));

    // Get user data from session
    const getUserData = () => {
        if (!session?.user) return { fullName: "", email: "", contactNumber: "", gender: "", dob: null, profileImage: "" };
        
        // For Google users
        if (isGoogleUser) {
            return {
                fullName: session.user.name || "",
                email: session.user.email || "",
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                contactNumber: (session.user as any)?.payload?.user?.contactNumber || "",
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                gender: (session.user as any)?.payload?.user?.gender || "",
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                dob: (session.user as any)?.payload?.user?.dob || null,
                profileImage: session.user.image || ""
            };
        }
        
        // For regular users - try different possible paths
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const user = (typeof (session.user as any).payload !== "undefined" && (session.user as any).payload?.user)
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            ? (session.user as any).payload.user
            : session.user;
        
        return {
            fullName: user.fullName || user.name || "",
            email: user.email || session.user.email || "",
            contactNumber: user.contactNumber || "",
            gender: user.gender || "",
            dob: user.dob || null,
            profileImage: user.profileImageLink || ""
        };
    };
    
    const userData = getUserData();

    // Pass data to client component
    return (
        <EditProfileClient
            userData={userData}
            isGoogleUser={isGoogleUser}
            userEmail={session.user?.email || ""}
        />
    );
};