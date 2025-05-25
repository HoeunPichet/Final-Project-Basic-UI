import Museum from "@/components/feature/card/museum";
import HeadingTitle from "@/components/feature/label/heading-title"
import { Label } from "@/components/ui/label";
import { FC } from "react"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination"
import { Button } from "@/components/ui/button";
import { SearchNormal } from "iconsax-reactjs";

const museums = [
    {
        id: 1,
        name: "National Museum",
        description: "The National Museum of Cambodia is located on Street 13 in central Phnom Penh, next to the Royal Palace. The visitor’s entrance to the compound and the admissions ticket booth are at the corner of Streets 13 and 178.",
        image: "/card/event-1.jpg",
        categoryName: "History",
        isFavorite: true,
        rating: 3.0,
    },
    {
        id: 2,
        name: "National Museum",
        description: "The National Museum of Cambodia is located on Street 13 in central Phnom Penh, next to the Royal Palace. The visitor’s entrance to the compound and the admissions ticket booth are at the corner of Streets 13 and 178.",
        image: "/card/event-2.jpg",
        categoryName: "History",
        isFavorite: false,
        rating: 4.8,
    },
    {
        id: 3,
        name: "National Museum",
        description: "The National Museum of Cambodia is located on Street 13 in central Phnom Penh, next to the Royal Palace. The visitor’s entrance to the compound and the admissions ticket booth are at the corner of Streets 13 and 178.",
        image: "/card/event-3.jpg",
        categoryName: "History",
        isFavorite: false,
        rating: 4.8,
    },
    {
        id: 4,
        name: "National Museum",
        description: "The National Museum of Cambodia is located on Street 13 in central Phnom Penh, next to the Royal Palace. The visitor’s entrance to the compound and the admissions ticket booth are at the corner of Streets 13 and 178.",
        image: "/card/event-1.jpg",
        categoryName: "History",
        isFavorite: false,
        rating: 4.0,
    },
    {
        id: 5,
        name: "National Museum",
        description: "The National Museum of Cambodia is located on Street 13 in central Phnom Penh, next to the Royal Palace. The visitor’s entrance to the compound and the admissions ticket booth are at the corner of Streets 13 and 178.",
        image: "/card/event-3.jpg",
        categoryName: "History",
        isFavorite: false,
        rating: 4.0,
    },
    {
        id: 6,
        name: "National Museum",
        description: "The National Museum of Cambodia is located on Street 13 in central Phnom Penh, next to the Royal Palace. The visitor’s entrance to the compound and the admissions ticket booth are at the corner of Streets 13 and 178.",
        image: "/card/event-2.jpg",
        categoryName: "History",
        isFavorite: false,
        rating: 4.0,
    },
    {
        id: 7,
        name: "National Museum",
        description: "The National Museum of Cambodia is located on Street 13 in central Phnom Penh, next to the Royal Palace. The visitor’s entrance to the compound and the admissions ticket booth are at the corner of Streets 13 and 178.",
        image: "/card/event-1.jpg",
        categoryName: "History",
        isFavorite: false,
        rating: 4.0,
    },
    {
        id: 8,
        name: "National Museum",
        description: "The National Museum of Cambodia is located on Street 13 in central Phnom Penh, next to the Royal Palace. The visitor’s entrance to the compound and the admissions ticket booth are at the corner of Streets 13 and 178.",
        image: "/card/event-2.jpg",
        categoryName: "History",
        isFavorite: false,
        rating: 4.0,
    },
    {
        id: 9,
        name: "National Museum",
        description: "The National Museum of Cambodia is located on Street 13 in central Phnom Penh, next to the Royal Palace. The visitor’s entrance to the compound and the admissions ticket booth are at the corner of Streets 13 and 178.",
        image: "/card/event-3.jpg",
        categoryName: "History",
        isFavorite: false,
        rating: 4.8,
    },
    {
        id: 10,
        name: "National Museum",
        description: "The National Museum of Cambodia is located on Street 13 in central Phnom Penh, next to the Royal Palace. The visitor’s entrance to the compound and the admissions ticket booth are at the corner of Streets 13 and 178.",
        image: "/card/event-2.jpg",
        categoryName: "History",
        isFavorite: false,
        rating: 4.0,
    },
];

export const MuseumCollection: FC = () => {
    return (
        <form className="grid gap-12 w-full pd-screen">
            {/* Museum Collections */}
            <section className="grid gap-10">
                <HeadingTitle title="Museum" highlight="Collections" />
                <div className="flex flex-col gap-8">
                    <div className="flex gap-8">
                        <div className="flex flex-col w-3/5 gap-2">
                            <Label htmlFor="title">
                                Search for
                            </Label>
                            <div className="bg-grey-50 w-full relative rounded-sm h-12 flex items-center px-1">
                                <input
                                    type="text"
                                    name="search"
                                    className="outline-none px-3 w-full placeholder:text-grey-400"
                                    placeholder="Search by title..."
                                />
                                <Button size={"icon"}>
                                    <SearchNormal size={18} />
                                </Button>
                            </div>
                        </div>
                        <div className="w-2/5 flex flex-col gap-2">
                            <Label htmlFor="category">
                                Category
                            </Label>
                            <Select name="category">
                                <SelectTrigger className="w-full">
                                    <SelectValue placeholder="All catetories" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="-1">All catetories</SelectItem>
                                    <SelectItem value="1">History</SelectItem>
                                    <SelectItem value="2">Art</SelectItem>
                                    <SelectItem value="3">Science</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <div className="flex w-full justify-between items-center">
                        <p className="text-p1">Showing 1 to 10 of 100 items</p>
                        <div className="flex items-center gap-5">
                            <label htmlFor="sortby" className="text-p1">Sort by:</label>
                            <Select name="sortby">
                                <SelectTrigger className="w-48">
                                    <SelectValue placeholder="Latest" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Latest">Latest</SelectItem>
                                    <SelectItem value="Popular">Popular</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </div>

                {/* Museum Items */}
                <Museum items={museums} />

                {/* Pagination */}
                <Pagination>
                    <PaginationContent>
                        <PaginationItem>
                            <PaginationPrevious href="#" />
                        </PaginationItem>
                        <PaginationItem>
                            <PaginationLink href="#" isActive>1</PaginationLink>
                        </PaginationItem>
                        <PaginationItem>
                            <PaginationLink href="#">
                                2
                            </PaginationLink>
                        </PaginationItem>
                        <PaginationItem>
                            <PaginationLink href="#">3</PaginationLink>
                        </PaginationItem>
                        <PaginationItem>
                            <PaginationEllipsis />
                        </PaginationItem>
                        <PaginationItem>
                            <PaginationLink href="#">
                                10
                            </PaginationLink>
                        </PaginationItem>
                        <PaginationItem>
                            <PaginationNext href="#" />
                        </PaginationItem>
                    </PaginationContent>
                </Pagination>
            </section>
        </form>
    )
}
