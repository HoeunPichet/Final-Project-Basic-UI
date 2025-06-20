import HeadingTitle from "@/components/feature/label/heading-title";
import { useTranslations } from "next-intl";
import { JSX } from "react";
import { FAQItem } from "./_components/faq-item";

export default function FAQPage(): JSX.Element {
    const t = useTranslations("faqPage");
    // Define FAQ structure with translation keys
    const faqQuestions = [
        { questionKey: "q1.question", answerKey: "q1.answer" },
        { questionKey: "q2.question", answerKey: "q2.answer" },
        { questionKey: "q3.question", answerKey: "q3.answer" },
        { questionKey: "q4.question", answerKey: "q4.answer" },
        { questionKey: "q5.question", answerKey: "q5.answer" },
        { questionKey: "q6.question", answerKey: "q6.answer" },
        { questionKey: "q7.question", answerKey: "q7.answer" },
        { questionKey: "q8.question", answerKey: "q8.answer" },
        { questionKey: "q9.question", answerKey: "q9.answer" },
        { questionKey: "q10.question", answerKey: "q10.answer" },
    ];

    return (
        <>
            <div className="container flex flex-col gap-10 pd-screen mt-12">
                {/* Header */}
                <div className="text-center mb-8">
                    <article className="flex items-center justify-center gap-5">
                        <span className="rounded-full w-full max-w-24 h-0.5 bg-grey-900"></span>
                        <HeadingTitle
                            titleKey="questions.title"
                            namespace="faqPage"
                        />
                        <span className="rounded-full w-full max-w-24 h-0.5 bg-grey-900"></span>
                    </article>
                    <p className="text-p1 mt-4 max-w-3xl mx-auto text-grey-800">
                        {t("qcm")}
                    </p>
                </div>

                {/* Accordion */}
                <div className="space-y-8">
                    {faqQuestions.map((faq, index) => (
                        <FAQItem
                            key={index}
                            question={t(faq.questionKey)}
                            answer={t(faq.answerKey)}
                        />
                    ))}
                </div>
            </div>
        </>
    );
}