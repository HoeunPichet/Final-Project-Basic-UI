import { Facebook, SmsTracking } from "iconsax-reactjs"
import { useTranslations } from "next-intl"
import Image from "next/image"
import Link from "next/link"
import { FC } from "react"
export const VisitorFooter: FC = () => {
    const t = useTranslations("explore")
    return (
        <footer className="bg-white pt-10 w-full">
            <section className="container pd-screen pt-10 border-t border-grey-50 grid sm:grid-cols-2 lg:grid-cols-9 2xl:lg:grid-cols-8 gap-8 sm:gap-12 lg:gap-5">
                <div className="lg:col-span-4 flex w-full gap-x-12 gap-y-5 lg:gap-5">
                    {/* Logo */}
                    <div className="flex-1 flex flex-col gap-2">
                        <Image src="/logo.svg" width={79} height={92} alt="Logo" />
                        <p className="text-p1 text-grey-900">{t("rock")}</p>
                        <div className="flex items-center gap-3 mt-1">
                            <Link href={"https://www.facebook.com/selamonty"} target="_blank">
                                <Facebook className="text-grey-900" size={24} />
                            </Link>
                            <Link href={"mailto:selamonty.team@gmail.com"}>
                                <SmsTracking className="text-grey-900" size={24} />
                            </Link>
                        </div>
                    </div>

                    {/* Explore */}
                    <div className="flex-1 flex flex-col gap-3">
                        <h3 className="text-h6 !font-bold text-grey-900">{t("Explore")}</h3>
                        <nav className="flex flex-col gap-2 [&>*]:text-grey-900">
                            <Link className="text-p1 w-fit hover:text-primary-700" href="/explore">{t("home")}</Link>
                            <Link className="text-p1 w-fit hover:text-primary-700" href="/events">{t("event")}</Link>
                            <Link className="text-p1 w-fit hover:text-primary-700" href="/museum">{t("museum")}</Link>
                            <Link className="text-p1 w-fit hover:text-primary-700" href="/about-us">{t("aboutUs")}</Link>
                            <Link className="text-p1 w-fit hover:text-primary-700" href="/faq">{t("faq")}</Link>
                        </nav>
                    </div>
                </div>

                {/* Address */}
                <div className="lg:col-span-2 flex flex-col gap-5">
                    <div className="flex flex-col gap-3">
                        <h3 className="text-h6 !font-bold text-grey-900">{t("address")}</h3>
                        <p className="text-p1 text-grey-900">{t("address1")}</p>
                    </div>
                    <div className="flex flex-col gap-3">
                        <h3 className="text-h6 !font-bold text-grey-900">{t("contact")}</h3>
                        <p className="text-p1 text-grey-900 inline-flex items-center gap-2">
                            <SmsTracking className="text-grey-900" size={22} />
                            selamonty@gmail.com
                        </p>
                    </div>
                </div>

                {/* Sponsor */}
                <div className="lg:col-span-3 2xl:col-span-2 flex flex-col gap-6">
                    <h3 className="text-h6 !font-bold text-grey-900">{t("sponsor")}</h3>
                    <div className="flex flex-col gap-5">
                        <div className="flex gap-5">
                            <Image src="/footer/kb.svg" height={35} width={108} alt="KB" />
                            <Image src="/footer/webcash.svg" height={37} width={190} alt="Webcash" />
                        </div>
                        <Image src="/footer/ptc.svg" height={42} width={50} alt="PTC" />
                    </div>
                </div>
            </section>

            {/* Footer Image */}
            <div className="container mt-10 md:mt-12 w-full max-w-full overflow-hidden flex justify-between">
                <Image
                    src="/footer/footer.svg"
                    className="mx-auto w-full object-cover"
                    width={1453}
                    height={81}
                    alt="Footer Image"
                />
            </div>

            {/* All Rights Reserved */}
            <div className="h-12 bg-primary-700 flex items-center justify-center">
                <p className="text-p1 text-white text-center px-2">{t("copyright")}</p>
            </div>
        </footer>
    )
}
