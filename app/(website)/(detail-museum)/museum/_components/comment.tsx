import Pagination from "@/components/feature/lib/pagination";
import StarRating from "@/components/feature/lib/star-rating";
import { ApiResponse } from "@/types/response";
import { ReviewCommentProps } from "@/types/review";
import { apiRequest } from "@/utils/api";
import Image from "next/image";

const comments = [
    {
        "id": 1,
        "name": "Alice Johnson",
        "date": "October 1, 2024",
        "comment": "I recently visited this museum with my family, and I have to say it was one of the most enriching experiences we've had together. The exhibits were not only informative but also beautifully curated. I especially appreciated the interactive sections that allowed my children to engage with history in a fun and educational way. The staff members were friendly and knowledgeable, always ready to answer questions or offer insights. Everything from the layout to the lighting made the experience very pleasant. I would definitely recommend this place to anyone looking to spend a meaningful day learning and exploring.",
        "rating": 5
    },
    {
        "id": 2,
        "name": "Bob Smith",
        "date": "October 2, 2024",
        "comment": "The museum itself is quite impressive with a wide range of exhibits covering different eras and cultures. However, I found the overall experience slightly dampened by how crowded it was during our visit. It was difficult to get close to some of the key displays without bumping into other visitors. Also, while the signage was generally helpful, a few areas could use better directions or digital guides to help navigate the space more efficiently. Still, the historical value and diversity of artifacts on display make it worth a visit if you don’t mind a bit of a crowd.",
        "rating": 3
    },
    {
        "id": 3,
        "name": "Clara Davis",
        "date": "October 3, 2024",
        "comment": "As someone who loves history, I was blown away by the depth and variety of the collections here. From ancient relics to modern art, there's something for every kind of history buff. What really stood out to me was the level of detail in each exhibit — not just what was being displayed, but why it mattered and how it connected to broader historical events. The audio guide was also top-notch, providing insightful commentary without overwhelming the listener. If I have any suggestion, it's that they should consider expanding the gift shop; it felt a bit too small given the size of the museum.",
        "rating": 4
    },
    {
        "id": 4,
        "name": "David Wilson",
        "date": "October 4, 2024",
        "comment": "Unfortunately, my visit didn't go as well as I had hoped. For the price of admission, I expected a much more immersive and high-quality experience. The building felt outdated, and many of the exhibits lacked proper lighting or explanation. There wasn’t enough seating either, which made it exhausting to walk through everything. I also noticed that several rooms were closed off for what looked like maintenance, which reduced the overall content available to visitors. Unless they improve the facilities and presentation, I wouldn’t recommend spending too much time or money here.",
        "rating": 2.5
    },
    {
        "id": 5,
        "name": "Elena Moore",
        "date": "October 5, 2024",
        "comment": "Took my two kids here for the weekend, and it turned into a perfect family activity. They loved the hands-on science section and kept asking questions about the fossils and dinosaurs. I was impressed with how engaging everything was for young minds. There were even special activities for kids, like scavenger hunts and craft stations, which kept them entertained between exhibits. The café inside was convenient and reasonably priced, offering healthy options for both adults and children. It's not just a museum — it's a great place to bond with your family while learning something new.",
        "rating": 5
    }
];

export const Comment: React.FC<{ museumId: string }> = async ({ museumId }) => {
    // const resolveSearchParams = await searchParams;
    // const reviewType = (resolveSearchParams?.type as string) || "high";

    // const response = await apiRequest<ApiResponse<ReviewCommentProps>>(`/reviews/${museumId}`);
    // const reviews = response?.payload || null;

    return (
        <>
            <section className="grid mb-12">
                {comments.map(item => {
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
