import { ProfileCircle, Warning2 } from "iconsax-reactjs";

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
        title: "Suspicious Activity Detected",
        description: "Multiple failed login attempts detected on admin account.",
        time: "Just now",
        type: "warning",
        isRead: false
    },
    {
        id: 2,
        title: "New Museum Registration",
        description: "A new museum owner has registered and is awaiting approval.",
        time: "Just now",
        type: "new",
        isRead: false
    },
    {
        id: 3,
        title: "Suspicious Activity Detected",
        description: "Multiple failed login attempts detected on admin account.",
        time: "Just now",
        type: "warning",
        isRead: false
    },
    {
        id: 4,
        title: "New Museum Registration",
        description: "A new museum owner has registered and is awaiting approval.",
        time: "Just now",
        type: "new",
        isRead: false
    },
    {
        id: 5,
        title: "Suspicious Activity Detected",
        description: "Multiple failed login attempts detected on admin account.",
        time: "Just now",
        type: "warning",
        isRead: false
    },
    {
        id: 6,
        title: "New Museum Registration",
        description: "A new museum owner has registered and is awaiting approval.",
        time: "Just now",
        type: "new",
        isRead: false
    },
    {
        id: 7,
        title: "Suspicious Activity Detected",
        description: "Multiple failed login attempts detected on admin account.",
        time: "Just now",
        type: "warning",
        isRead: false
    },
    {
        id: 8,
        title: "New Museum Registration",
        description: "A new museum owner has registered and is awaiting approval.",
        time: "Just now",
        type: "new",
        isRead: false
    },
];

export function AdminNotification() {

    return (
        <div className="grid w-full gap-3 max-h-100vh overflow-auto hidden-scroll">
            {notificationData && notificationData.map(item => (
                <div key={item.id} className={`p-3 rounded-md border-s-3  ${item.type == "new" ? "bg-light-blue-sky border-blue" : "bg-primary-50/50 border-primary-700"}`}>
                    <div className="flex items-start gap-2.5">
                        {item.type == "new" && (<ProfileCircle size={22} className="[&>*]:stroke-blue shrink-0" />)}
                        {item.type == "warning" && (<Warning2 size={22} className="[&>*]:stroke-primary-700 shrink-0" />)}
                        <div className="flex flex-col gap-0.5">
                            <p className={`text-p2 line-clamp-1 ${item.type == "new" ? "text-blue" : "text-primary-700"}`}>{item.title}</p>
                            <p className="text-c1 text-grey-900 line-clamp-2">{item.description}</p>
                            <p className="text-p5 text-grey-500">{item.time}</p>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
