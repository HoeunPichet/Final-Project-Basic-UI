import Pagination from "@/components/feature/lib/pagination";
import StarRating from "@/components/feature/lib/star-rating";
import Image from "next/image";

type CommentProps = {
    id: number;
    name: string;
    date: string;
    comment: string;
    rating: number;
}

type CommentComponentProps = {
    items: CommentProps[];
}

export const Comment: React.FC<CommentComponentProps> = ({ items }) => {

    return (
        <>
            <section className="grid mb-12">
                {items && items.map(item => {

                    return (
                        <div key={item.id} className="flex flex-col w-full gap-7 py-8 border-b border-grey-300">
                            <div className="flex w-full justify-between items-center gap-5">
                                <div className="flex items-center gap-3">
                                    <Image src={"/profile/man.webp"} className="object-cover w-13 h-13 rounded-full" width={50} height={50} alt={item.name} />
                                    <div className="flex flex-col">
                                        <h5 className="text-h5 text-grey-900">{item.name}</h5>
                                        <p className="text-p1 text-grey-900">{item.date}</p>
                                    </div>
                                </div>
                                <div className="flex gap-1.5">
                                    <StarRating rating={item.rating} />
                                </div>
                            </div>
                            <p className="text-p1 text-grey-800">{item.comment}</p>
                        </div>
                    )
                })}
            </section>
            {/* Pagination */}
            <div className="grid justify-center">
                <Pagination />
            </div>
        </>
    );
}
