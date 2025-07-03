"use client";

import Innercard from "@/components/feature/card/inner-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Message } from "iconsax-reactjs";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { sendMessageAction } from "@/action/send-message/send-message-action";

// Define the validation schema with Zod
const messageSchema = z.object({
    message: z
        .string()
        .nonempty("Message is required")
        .min(3, "Message must be at least 3 characters"),
});

// Infer the type from the schema
type MessageFormData = z.infer<typeof messageSchema>;

interface SendMessageProps {
    museumEmail?: string;
    museumName?: string;
}

export const SendMessage: React.FC<SendMessageProps> = ({
    museumEmail = "",
    museumName = "",
}) => {
    // Initialize useForm with Zod resolver
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
    } = useForm<MessageFormData>({
        resolver: zodResolver(messageSchema),
        defaultValues: {
            message: "",
        },
    });

    // Handle form submission
    const onSubmit = async (data: MessageFormData) => {
        try {
            const response = await sendMessageAction({
                museumEmail,
                museumName,
                message: data.message,
            });
            console.log("response", response);
            if (response?.status === "OK") {
                toast.success("Message sent successfully!");
                reset(); // Reset form after successful submission
            } else {
                toast.error(response?.message || "Failed to send message");
            }
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
        } catch (error) {
            toast.error("An error occurred while sending the message");
        }
    };

    return (
        <Innercard className="gap-5">
            <h5 className="text-s1 text-grey-900">Message to Museum</h5>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                    <Input
                        placeholder="Send direct message to museum"
                        {...register("message")}
                    />
                    {errors.message && (
                        <p className="text-red-500 text-sm mt-1">
                            {errors.message.message}
                        </p>
                    )}
                </div>
                <div className="ml-auto">
                    <Button type="submit" disabled={isSubmitting}>
                        <Message size={24} color="#fff" />
                        {isSubmitting ? "Sending..." : "Send Message"}
                    </Button>
                </div>
            </form>
        </Innercard>
    );
};
