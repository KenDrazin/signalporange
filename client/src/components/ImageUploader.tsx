import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Upload, Loader2, Check, Image as ImageIcon } from "lucide-react";
import { formatImageForBlog } from "@/lib/imageFormatter";
import { useToast } from "@/hooks/use-toast";

interface ImageUploaderProps {
  onUploadComplete: (imageUrl: string) => void;
  currentImageUrl?: string;
  className?: string;
}

export function ImageUploader({
  onUploadComplete,
  currentImageUrl,
  className,
}: ImageUploaderProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [isFormatting, setIsFormatting] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      toast({
        title: "Invalid file",
        description: "Please select an image file",
        variant: "destructive",
      });
      return;
    }

    // Validate file size (10MB)
    if (file.size > 10 * 1024 * 1024) {
      toast({
        title: "File too large",
        description: "Please select an image under 10MB",
        variant: "destructive",
      });
      return;
    }

    try {
      // Step 1: Format the image
      setIsFormatting(true);
      const formattedResult = await formatImageForBlog(file);
      
      // Create preview
      const previewBlobUrl = URL.createObjectURL(formattedResult.blob);
      setPreviewUrl(previewBlobUrl);
      setIsFormatting(false);

      // Step 2: Get upload URL
      setIsUploading(true);
      const uploadParamsResponse = await fetch("/api/objects/upload", {
        method: "POST",
        credentials: "include",
      });
      
      if (!uploadParamsResponse.ok) {
        throw new Error("Failed to get upload URL");
      }
      
      const { uploadURL } = await uploadParamsResponse.json();

      // Step 3: Upload the formatted image
      const uploadResponse = await fetch(uploadURL, {
        method: "PUT",
        body: formattedResult.blob,
        headers: {
          "Content-Type": "image/jpeg",
        },
      });

      if (!uploadResponse.ok) {
        throw new Error("Failed to upload image");
      }

      // Step 4: Finalize upload and get public URL
      const finalizeResponse = await fetch("/api/blog-images/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fileURL: uploadURL }),
        credentials: "include",
      });

      if (!finalizeResponse.ok) {
        throw new Error("Failed to finalize upload");
      }

      const { objectPath } = await finalizeResponse.json();
      
      onUploadComplete(objectPath);
      
      toast({
        title: "Success",
        description: "Image formatted and uploaded (1200x675)",
      });

    } catch (error) {
      console.error("Upload error:", error);
      toast({
        title: "Upload failed",
        description: error instanceof Error ? error.message : "Failed to upload image",
        variant: "destructive",
      });
    } finally {
      setIsFormatting(false);
      setIsUploading(false);
      // Reset input
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const displayUrl = previewUrl || currentImageUrl;
  const isProcessing = isFormatting || isUploading;

  return (
    <div className={className}>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
        data-testid="input-image-file"
      />
      
      <div className="space-y-3">
        {displayUrl && (
          <div className="relative aspect-video w-full max-w-md rounded-lg overflow-hidden border bg-muted">
            <img
              src={displayUrl}
              alt="Preview"
              className="w-full h-full object-cover"
            />
            {isProcessing && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <div className="text-center text-white">
                  <Loader2 className="h-8 w-8 animate-spin mx-auto mb-2" />
                  <p className="text-sm">
                    {isFormatting ? "Formatting..." : "Uploading..."}
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
        
        <Button
          type="button"
          variant="outline"
          onClick={() => fileInputRef.current?.click()}
          disabled={isProcessing}
          data-testid="button-upload-image"
        >
          {isProcessing ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              {isFormatting ? "Formatting..." : "Uploading..."}
            </>
          ) : (
            <>
              <Upload className="h-4 w-4" />
              Upload & Auto-Format
            </>
          )}
        </Button>
        
        <p className="text-xs text-muted-foreground">
          Images are automatically resized to 1200x675 (16:9). Non-matching aspect ratios get a blurred background fill.
        </p>
      </div>
    </div>
  );
}
