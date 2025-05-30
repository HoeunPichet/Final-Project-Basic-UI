import {User} from "iconsax-reactjs";

export function AdminNotificationCard() {
    // const notifications = [
    //     {
    //         title: "Suspicious Activity Detected",
    //         description: "Multiple failed login attempts detected on admin account.",
    //         time: "Just now",
    //     },
    //     {
    //         title: "New Owner Registration",
    //         description: "A new museum owner has registered and is waiting approval.",
    //         time: "5 minutes ago",
    //     }
    // ];

    return (
        <div className="p-3 bg-light-blue-sky rounded-[10px] border-s-2 border-primary-700">
            <div className="flex gap-2.5">
                <User size={18} color="var(--color-blue)" />
                <div className="flex flex-col gap-0.5">
                    <p className="text-p3 text-blue">New Owner Registration</p>
                    <p className="text-c1 text-grey-900">A new museum owner has registered and is waiting approval.</p>
                    <p className="text-p5 text-grey-500">5 minutes ago</p>
                </div>

                {/*{*/}
                {/*    notifications.map((notification) => {*/}
                {/*        {notification.title}*/}
                {/*    })*/}
                {/*}*/}
            </div>
        </div>
    );
}
