import { useState, useRef, useEffect } from "react";
import DragDropUpload from "../components/DragDropUpload";

export default function UploadImagePage() {
  const [uploadedFile, setUploadedFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const imagePreviewRef = useRef(null);

  const handleFileSelect = (file) => {
    setUploadedFile(file);
    console.log("File selected:", file);

    // Create image preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setImagePreview(e.target.result);
    };
    reader.readAsDataURL(file);
  };

  // Scroll to image preview when it's loaded
  useEffect(() => {
    if (imagePreview && imagePreviewRef.current) {
      setTimeout(() => {
        imagePreviewRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }, 100);
    }
  }, [imagePreview]);

  const handleRemoveBackground = async () => {
    setIsProcessing(true);
    console.log("Starting background removal process...");

    try {
      // TODO: Add API call to remove background
      // const formData = new FormData();
      // formData.append('image', uploadedFile);
      // const response = await fetch('/api/remove-background', {
      //   method: 'POST',
      //   body: formData,
      // });
      // const result = await response.json();
      // Handle result and display processed image
    } catch (error) {
      console.error("Error removing background:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <main className="mt-8 max-w-5xl mx-auto">
      <div className="mb-12 bg-white dark:bg-gray-800 p-8 rounded-lg">
        <p className="text-lg text-gray-700 dark:text-gray-300 text-center leading-relaxed">
          Welcome to BG Remover! This tool allows you to easily remove
          backgrounds from your images. Simply upload your image, and our
          AI-powered algorithm will do the rest. Whether you're looking to
          create professional product photos or just want to have fun with your
          pictures, BG Remover has got you covered!
        </p>
      </div>

      {/* File upload section */}
      <div className="mt-12 mb-12">
        <DragDropUpload onFileSelect={handleFileSelect} />
      </div>

      {/* File info display */}
      {uploadedFile && (
        <div className="mt-8 p-8 bg-white dark:bg-gray-800 rounded-lg shadow-md max-w-2xl mx-auto border border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
            File Selected
          </h2>
          <div className="space-y-3 text-gray-700 dark:text-gray-300">
            <p className="flex justify-between">
              <span className="font-medium">Name:</span>
              <span className="text-gray-600 dark:text-gray-400">
                {uploadedFile.name}
              </span>
            </p>
            <p className="flex justify-between">
              <span className="font-medium">Size:</span>
              <span className="text-gray-600 dark:text-gray-400">
                {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
              </span>
            </p>
            <p className="flex justify-between">
              <span className="font-medium">Type:</span>
              <span className="text-gray-600 dark:text-gray-400">
                {uploadedFile.type}
              </span>
            </p>
          </div>
        </div>
      )}

      {/* Image preview */}
      {imagePreview && (
        <div
          ref={imagePreviewRef}
          className="mt-8 p-8 bg-white dark:bg-gray-800 rounded-lg shadow-md mx-auto border border-gray-200 dark:border-gray-700 w-full"
        >
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-6">
            Image Preview
          </h3>
          <div className="flex justify-center items-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600 p-8 min-h-96">
            <img
              src={imagePreview}
              alt="Uploaded preview"
              className="max-w-full max-h-96 object-contain"
            />
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-4 text-center">
            Original image size will be maintained during processing
          </p>

          {/* Remove Background Button */}
          <div className="mt-8 flex gap-4 justify-center">
            <button
              onClick={handleRemoveBackground}
              disabled={isProcessing}
              className={`px-8 py-3 rounded-lg font-semibold text-white transition-all duration-300 flex items-center gap-2 ${
                isProcessing
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 cursor-pointer active:scale-95 shadow-lg hover:shadow-xl"
              }`}
            >
              {isProcessing ? (
                <>
                  <span className="animate-spin">⏳</span>
                  Processing...
                </>
              ) : (
                <>Remove Background</>
              )}
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
