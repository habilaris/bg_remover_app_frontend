import { useState, useRef, useEffect } from "react";
import { AlertCircle, Check } from "lucide-react";
import DragDropUpload from "../components/DragDropUpload";

export default function UploadImagePage() {
  const [uploadedFile, setUploadedFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processedImage, setProcessedImage] = useState(null);
  const [error, setError] = useState("");
  const [freeRemovalsLeft, setFreeRemovalsLeft] = useState(3);
  const imagePreviewRef = useRef(null);

  const handleFileSelect = (file) => {
    setUploadedFile(file);
    setError("");
    setProcessedImage(null);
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
    setError("");
    console.log("Starting background removal process...");

    try {
      // TODO: Add API call to remove background
      // const formData = new FormData();
      // formData.append('image', uploadedFile);
      // const response = await fetch('/api/remove-background', {
      //   method: 'POST',
      //   body: formData,
      // });

      // if (!response.ok) {
      //   throw new Error('Failed to process image');
      // }

      // const result = await response.json();
      // setProcessedImage(result.processedImage);
      // setFreeRemovalsLeft(prev => Math.max(0, prev - 1));

      // For demonstration, simulate success after 2 seconds
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Simulate processed image (in real scenario, this comes from API)
      setProcessedImage(imagePreview);
      setFreeRemovalsLeft((prev) => Math.max(0, prev - 1));
    } catch (error) {
      console.error("Error removing background:", error);
      setError(error.message || "Failed to process image. Please try again.");
      setProcessedImage(null);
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
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              {processedImage ? "Comparison" : "Image Preview"}
            </h3>
          </div>

          {/* Pricing Notification */}
          <div
            className={`mb-6 p-4 rounded-lg border flex items-start gap-3 ${
              freeRemovalsLeft > 0
                ? "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800"
                : "bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800"
            }`}
          >
            <div className="flex-shrink-0 mt-0.5">
              {freeRemovalsLeft > 0 ? (
                <Check className="h-5 w-5 text-green-600 dark:text-green-400" />
              ) : (
                <AlertCircle className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              )}
            </div>
            <div className="flex-1">
              {freeRemovalsLeft > 0 ? (
                <>
                  <p className="font-medium text-green-900 dark:text-green-200">
                    You have {freeRemovalsLeft} free HD removals left
                  </p>
                  <p className="text-sm text-green-800 dark:text-green-300 mt-1">
                    After free removals are exhausted, each image removal will
                    cost ₨ 10
                  </p>
                </>
              ) : (
                <>
                  <p className="font-medium text-blue-900 dark:text-blue-200">
                    You've used all free removals
                  </p>
                  <p className="text-sm text-blue-800 dark:text-blue-300 mt-1">
                    You can continue to remove backgrounds for just ₨ 10 per
                    image. Click the button below to proceed with the removal
                    and payment process.
                  </p>
                </>
              )}
            </div>
          </div>

          {/* Error Display */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-red-900 dark:text-red-200">
                  Processing Failed
                </p>
                <p className="text-sm text-red-800 dark:text-red-300 mt-1">
                  {error}
                </p>
              </div>
            </div>
          )}

          {/* Image Comparison View */}
          {processedImage ? (
            <div className="space-y-6">
              {/* Side by side comparison */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Original Image */}
                <div>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                    Original Image
                  </p>
                  <div className="flex justify-center items-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 rounded-lg border-2 border-gray-300 dark:border-gray-600 p-4 min-h-80">
                    <img
                      src={imagePreview}
                      alt="Original"
                      className="max-w-full max-h-80 object-contain"
                    />
                  </div>
                </div>

                {/* Processed Image */}
                <div>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3 flex items-center gap-2">
                    <span className="inline-block h-2 w-2 bg-green-500 rounded-full"></span>
                    Processed Image
                  </p>
                  <div className="flex justify-center items-center bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-900/10 rounded-lg border-2 border-green-300 dark:border-green-600 p-4 min-h-80">
                    <img
                      src={processedImage}
                      alt="Processed"
                      className="max-w-full max-h-80 object-contain"
                    />
                  </div>
                </div>
              </div>

              {/* Download Section */}
              <div className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-900/10 rounded-lg border border-blue-200 dark:border-blue-800">
                <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
                  Background removed successfully!
                </h4>
                <div className="flex gap-4 flex-wrap">
                  <button
                    className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
                    OnClick={() => {
                      // Handle PNG download
                    }}
                  >
                    Download PNG
                  </button>
                  <button
                    className="px-6 py-2 bg-gray-600 hover:bg-gray-700 text-white font-medium rounded-lg transition-colors"
                    OnClick={() => {
                      // Handle JPG download
                    }}
                  >
                    Download JPG
                  </button>
                  <button
                    onClick={() => setProcessedImage(null)}
                    className="px-6 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-medium rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  >
                    Process Another
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <>
              {/* Original preview only */}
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
                    <>✨ Remove Background</>
                  )}
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </main>
  );
}
