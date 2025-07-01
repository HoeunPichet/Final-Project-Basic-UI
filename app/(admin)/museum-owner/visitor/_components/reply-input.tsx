"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Send2 } from "iconsax-reactjs";
import { replyReview } from "@/action/review/review-action";

export type ReplyInputProps = {
    reviewId: string;
    reply: string | null;
};

export const ReplyInput: React.FC<ReplyInputProps> = ({ reviewId, reply }) => {
    const [replyText, setReplyText] = useState("");
    const [submittedReply, setSubmittedReply] = useState<string | null>(reply);

    const handleSendReply = async () => {
        if (!replyText.trim()) return;

        await replyReview({ reviewId, reply: replyText });
        setSubmittedReply(replyText);
        setReplyText("");
    };

    //  If already replied, display the reply
    if (submittedReply) {
        return (
            <div className="bg-gray-50 border border-gray-200 rounded p-3 text-sm text-gray-700">
                <strong className="block mb-1 text-primary-700">Your Reply:</strong>
                <p>{submittedReply}</p>
            </div>
        );
    }

    // Otherwise, show input field and send button
    return (
        <div className="flex items-end justify-between gap-7">
            <Input
                placeholder="Reply to the message"
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
            />
            <Button
                variant="outline"
                className="border-primary-700 text-primary-700"
                onClick={handleSendReply}
            >
                <Send2 size={24} className="fill-primary-700 [&>*]:stroke-white" />
            </Button>
        </div>
    );
};
