"use client"
import { CategoryProps } from "@/app/(website)/(content)/museum/_components/museum-collection";
import { useEffect, useState, useTransition } from "react";
import { EditMuseumFormData, editMuseumSchema } from "../_lib/validators";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { editAboutMuseumAction } from "@/action/profile/about-museum-action";
import { toast } from "sonner";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Edit } from "iconsax-reactjs";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface EditMuseumProps {
    categories: CategoryProps[];
    name?: string;
    description?: string | "";
    categoryId?: string | ""; 
}

export function EditMuseum({ categories, name, description, categoryId }: EditMuseumProps) {
    const [open, setOpen] = useState(false)
    const [isPending, startTransition] = useTransition()

    const form = useForm<EditMuseumFormData>({
        resolver: zodResolver(editMuseumSchema),
        mode: "onChange",
        defaultValues: {
            name: name || "",
            categoryId: categoryId || "",
            description: description || ""
        }
    })

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
        setValue,
        trigger,
        watch
    } = form
    // Watch the categoryId value to sync with Select component
    const categoryValue = watch("categoryId")
    // Sync form values with props when they change
    useEffect(() => {
        if (open) { // Only reset when dialog is open
            setValue("name", name || "")
            setValue("categoryId", categoryId || "")
            setValue("description", description || "")
            // Trigger validation after setting values
            trigger()
        }
    }, [name, description, categoryId, open, setValue, trigger])

    const onSubmit = async (data: EditMuseumFormData) => {
        startTransition(async () => {
            try {
                const result = await editAboutMuseumAction(data)
                if (result?.status === "OK") {
                    toast.success(result?.message || "Museum updated successfully")
                    setOpen(false)
                } else {
                    toast.error(result?.errors?.message || "Failed to update museum")
                }
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            } catch (error) {
                toast.error("An unexpected error occurred")
            }
        })
    }

    const handleOpenChange = (newOpen: boolean) => {
        if (!isPending) {
            setOpen(newOpen)
            if (newOpen) {
                // Reset form when opening dialog
                reset({
                    name: name || "",
                    categoryId: categoryId || "",
                    description: description || ""
                })
            }
        }
    }

    const handleCategoryChange = (value: string) => {
        setValue("categoryId", value)
        trigger("categoryId")
    }

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogTrigger asChild>
                <Button size={'sm'} className="px-3 font-normal">
                    <Edit size={16} color="#fff" className="[&>*]:stroke-2 text-p4" />
                    Edit
                </Button>
            </DialogTrigger>
            <DialogContent
                className="sm:max-w-sm bg-white [&>button]:hidden"
                onPointerDownOutside={(e) => e.preventDefault()}
                onEscapeKeyDown={(e) => e.preventDefault()}
            >
                <DialogHeader>
                    <DialogTitle className="text-center text-grey-900 pb-3">
                        Edit About Museum
                    </DialogTitle>
                    <DialogDescription>
                        Update your museum information and settings.
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                    <div className="grid w-full gap-5">
                        <div className="grid gap-3">
                            <Label htmlFor="name">Museum Name</Label>
                            <Input
                                id="name"
                                placeholder="Museum Name"
                                {...register("name")}
                                disabled={isPending}
                                className={errors.name ? "border-red-500" : ""}
                            />
                            {errors.name && (
                                <p className="text-sm text-red-500">{errors.name.message}</p>
                            )}
                        </div>

                        <div className="flex flex-col gap-3">
                            <Label htmlFor="categoryId">Category</Label>
                            <Select
                                value={categoryValue}
                                onValueChange={handleCategoryChange}
                                disabled={isPending}
                            >
                                <SelectTrigger className={`w-full ${errors.categoryId ? "border-red-500" : ""}`}>
                                    <SelectValue placeholder="Select a category" />
                                </SelectTrigger>
                                <SelectContent>
                                    {categories && categories.map(item => (
                                        <SelectItem
                                            key={item.museumCategoryId} 
                                            value={item.museumCategoryId}
                                        >
                                            {item.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            {errors.categoryId && (
                                <p className="text-sm text-red-500">{errors.categoryId.message}</p>
                            )}
                        </div>

                        <div className="grid gap-3">
                            <Label htmlFor="description">Description</Label>
                            <Textarea
                                id="description"
                                placeholder="Write your description"
                                className={`h-10 ${errors.description ? "border-red-500" : ""}`}
                                {...register("description")}
                                disabled={isPending}
                            />
                            {errors.description && (
                                <p className="text-sm text-red-500">{errors.description.message}</p>
                            )}
                        </div>
                    </div>

                    <DialogFooter className="space-x-3 mt-3">
                        <DialogClose asChild>
                            <Button
                                type="button"
                                size={"md"}
                                variant={"outline"}
                                disabled={isPending}
                            >
                                Cancel
                            </Button>
                        </DialogClose>
                        <Button
                            type="submit"
                            size={"md"}
                            className="px-6"
                            disabled={isPending}
                        >
                            {isPending ? "Saving..." : "Save"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}