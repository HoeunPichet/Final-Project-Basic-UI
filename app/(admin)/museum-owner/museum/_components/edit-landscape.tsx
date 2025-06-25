"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Edit } from "iconsax-reactjs";
import FileUpload from "@/components/ui/upload-file";
import { useCallback, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { TextValidation } from "@/components/feature/fallback/text-validation";
import { uploadFile, deleteFile } from "@/action/upload/file-action";
import { toast } from "sonner";
import { editLandscapeAction } from "@/action/landscape/update-landscape";

// Zod schema aligned with CreateEventPage's imageLinks
const editLandscapeSchema = z.object({
  landscapeLink: z
    .array(z.instanceof(File))
    .min(1, "At least one image is required")
    .max(10, "Maximum 10 images allowed")
    .optional(),
});

type EditLandscapeZod = z.infer<typeof editLandscapeSchema>;

type LandscapeImageProps = {
  landscapeLink: {
    images?: string[];
  };
};

export function EditLandscape({ landscapeLink }: LandscapeImageProps) {
  const [isSubmit, setIsSubmit] = useState<boolean>(false);
  const [open, setOpen] = useState<boolean>(false);
  const [defaultImages, setDefaultImages] = useState<{ url: string }[]>(
    landscapeLink?.images ? landscapeLink.images.map((url) => ({ url })) : []
  );
  const [removedImages, setRemovedImages] = useState<string[]>([]); // Track removed images

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
    setError,
  } = useForm<EditLandscapeZod>({
    resolver: zodResolver(editLandscapeSchema),
    mode: "onChange",
  });

  const handleDefaultImagesChange = useCallback(
    (remainingImages: { url: string }[]) => {
      // Identify removed images by comparing with original landscapeLink.images
      const currentUrls = remainingImages.map((img) => img.url);
      const originalUrls = landscapeLink?.images || [];
      const newlyRemoved = originalUrls.filter((url) => !currentUrls.includes(url));
      setRemovedImages((prev) => [...new Set([...prev, ...newlyRemoved])]); // Add to removedImages
      setDefaultImages(remainingImages);
    },
    [landscapeLink?.images]
  );

  const submitLandscape = async (data: EditLandscapeZod) => {
    // Check if no new images and no default images
    if (!data.landscapeLink?.length && defaultImages.length === 0) {
      setError("landscapeLink", {
        type: "manual",
        message: "At least one image is required",
      });
      return;
    }

    setIsSubmit(true);

    try {
      let imageUrls: string[] = defaultImages.map((img) => img.url); // Start with remaining default images

      // Upload new images if provided, matching CreateEventPage
      if (data.landscapeLink?.length) {
        const uploadedFiles = await Promise.all(
          data.landscapeLink.map(async (file) => {
            try {
              const uploadResult = await uploadFile({ file, type: "IMAGE" });
              if (!uploadResult?.payload?.fileUrl) {
                throw new Error("Failed to upload image");
              }
              return uploadResult.payload.fileUrl;
            } catch (error) {
              toast.error(
                error instanceof Error ? error.message : "Failed to upload image"
              );
              return null;
            }
          })
        );

        // Filter out failed uploads
        const validUrls = uploadedFiles.filter((url): url is string => url !== null);

        if (validUrls.length === 0 && data.landscapeLink.length > 0) {
          setError("landscapeLink", {
            type: "manual",
            message: "No valid images were uploaded",
          });
          setIsSubmit(false);
          return;
        }

        imageUrls = [...imageUrls, ...validUrls]; // Combine default and new images
      }

      // Delete only images explicitly removed by the user
      if (removedImages.length > 0) {
        await Promise.all(
          removedImages.map(async (url) => {
            try {
              await deleteFile(url);
            } catch (error) {
              console.error("Failed to delete removed image:", error);
            }
          })
        );
      }

      // Create JSONB object, matching CreateEventPage
      const imageLinksJsonb = { images: imageUrls };

      // Call server action
      const response = await editLandscapeAction({
        landscapeLink: imageLinksJsonb,
      });

      if (response?.status === "OK") {
        toast.success("Landscape images updated successfully!");
        setOpen(false);
        setRemovedImages([]); // Clear removed images on success
      } else {
        toast.error(
          response?.errors?.message ||
            response?.errors?.landscapeLink ||
            "Failed to update landscape images."
        );
        // Clean up newly uploaded images on failure, like CreateEventPage
        await Promise.all(
          imageUrls
            .filter((url) => !landscapeLink?.images?.includes(url)) // Only delete new images
            .map(async (url) => {
              try {
                await deleteFile(url);
              } catch (error) {
                console.error("Failed to clean up image:", error);
              }
            })
        );
      }
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "An unexpected error occurred."
      );
    } finally {
      setIsSubmit(false);
    }
  };

  const handleOpenChange = (newOpen: boolean) => {
    setOpen(newOpen);

    if (!newOpen) {
      reset();
      setIsSubmit(false);
      setRemovedImages([]); // Clear removed images on close
    } else {
      setDefaultImages(
        landscapeLink?.images ? landscapeLink.images.map((url) => ({ url })) : []
      );
      reset({
        landscapeLink: undefined,
      });
      setRemovedImages([]); // Reset removed images on open
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button size={"sm"} className="px-3 font-normal">
          <Edit size={16} color="#fff" className="[&>*]:stroke-2 text-p4" />
          Edit
        </Button>
      </DialogTrigger>
      <DialogContent
        className="max-h-[90vh] overflow-auto sm:max-w-2xl bg-white [&>button]:hidden"
        onPointerDownOutside={(e) => e.preventDefault()}
        onEscapeKeyDown={(e) => e.preventDefault()}
      >
        <DialogHeader>
          <DialogTitle className="text-center text-grey-900 pb-3">
            Edit Landscape Images
          </DialogTitle>
        </DialogHeader>
        <form
          onSubmit={handleSubmit(submitLandscape)}
          encType="multipart/form-data"
          className="grid gap-5 content-start"
        >
          <div className="flex flex-col gap-2">
            <Controller
              name="landscapeLink"
              control={control}
              render={({ field: { onChange } }) => (
                <FileUpload
                  className="upload-landscape w-full"
                  multiple={true}
                  acceptedFileTypes="PNG, JPG, JPEG"
                  maxFiles={10}
                  title="Upload Images"
                  required
                  defaultImages={defaultImages}
                  onFileUpload={(files) => {
                    onChange(files);
                  }}
                  onDefaultImagesChange={handleDefaultImagesChange}
                />
              )}
            />
            <TextValidation text={errors?.landscapeLink?.message || ""} />
          </div>
        </form>
        <DialogFooter className="space-x-3 mt-3">
          <DialogClose asChild>
            <Button size={"md"} variant={"outline"}>Cancel</Button>
          </DialogClose>
          <Button
            size={"md"}
            disabled={isSubmit}
            onClick={handleSubmit(submitLandscape)}
            className="px-6"
          >
            {isSubmit ? "Saving..." : "Save"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}