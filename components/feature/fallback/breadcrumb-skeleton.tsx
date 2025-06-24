export const BreadcrumbSkeleton = () => {
    return (
        <div className="animate-pulse px-7 w-full h-13 border-b bg-white flex items-center gap-5">
            <div className="bg-grey-100 h-7 rounded-md w-20"></div>
            <div className="bg-grey-100 h-7 rounded-md w-20"></div>
            <div className="bg-grey-50 h-7 rounded-md w-20"></div>
        </div>
    );
}
