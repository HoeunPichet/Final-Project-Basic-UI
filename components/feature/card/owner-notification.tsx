import { ArchiveAdd, TickCircle, Ticket } from "iconsax-reactjs";

type NotificationProps = {
    id: number;
    title: string;
    description: string;
    time: string;
    type: string;
    isRead: boolean;
}

const notificationData: NotificationProps[] = [
    {
        id: 1,
        title: "New Booking",
        description: "A new visitor has booked ticket.",
        time: "Just now",
        type: "new",
        isRead: false
    },
    {
        id: 2,
        title: "New Request Tour",
        description: "A new visitor has requested for tour.",
        time: "Just now",
        type: "request",
        isRead: false
    },
    {
        id: 3,
        title: "Paid Tour",
        description: "Visitor has been paid successfully for tour.",
        time: "Just now",
        type: "paid",
        isRead: false
    },
    {
        id: 4,
        title: "New Booking",
        description: "A new visitor has booked ticket.",
        time: "Just now",
        type: "new",
        isRead: false
    },
    {
        id: 5,
        title: "New Request Tour",
        description: "A new visitor has requested for tour.",
        time: "Just now",
        type: "request",
        isRead: false
    },
    {
        id: 6,
        title: "Paid Tour",
        description: "Visitor has been paid successfully for tour.",
        time: "Just now",
        type: "paid",
        isRead: false
    },
    {
        id: 7,
        title: "New Request Tour",
        description: "A new visitor has requested for tour.",
        time: "Just now",
        type: "request",
        isRead: false
    },
    {
        id: 8,
        title: "Paid Tour",
        description: "Visitor has been paid successfully for tour.",
        time: "Just now",
        type: "paid",
        isRead: false
    },
];

export function OwnerNotification() {

    return (
        <div className="grid w-full gap-3 max-h-100vh overflow-auto hidden-scroll">
            {notificationData && notificationData.map(item => (
                <div key={item.id} className={`p-3 rounded-md border-s-3  ${item.type == "paid" ? "bg-light-green border-green" : "bg-light-blue-sky border-blue"}`}>
                    <div className="flex items-start gap-2.5">
                        {item.type == "new" && (<Ticket size={22} className="[&>*]:stroke-blue shrink-0" />)}
                        {item.type == "request" && (<ArchiveAdd size={22} className="[&>*]:stroke-blue shrink-0" />)}
                        {item.type == "paid" && (<TickCircle size={22} className="[&>*]:stroke-green shrink-0" />)}
                        <div className="flex flex-col gap-0.5">
                            <p className={`text-p2 line-clamp-1 ${item.type == "paid" ? "text-green" : "text-blue"}`}>{item.title}</p>
                            <p className="text-c1 text-grey-900 line-clamp-2">{item.description}</p>
                            <p className="text-p5 text-grey-500">{item.time}</p>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
