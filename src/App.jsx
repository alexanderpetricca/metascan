import { useState, useEffect } from "react";
import ExifReader from "exifreader";
import FileCard from "@/components/FileCard";
import DataCard from "@/components/DataCard";

function App() {
  const [previewUrl, setPreviewUrl] = useState(null);
  const [metadata, setMetadata] = useState([]);
  const [error, setError] = useState(null);
  const [fileName, setFileName] = useState("");

  // Cleanup object URLS
  useEffect(() => {
    return () => {
      // If the component unmounts entirely, clean up whatever is currently a blob
      if (previewUrl?.startsWith("blob:")) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  // Parse Local Files
  const processLocalFile = async (file) => {
    try {
      setError(null);
      setFileName(file.name);

      if (previewUrl && previewUrl.startsWith("blob:")) {
        URL.revokeObjectURL(previewUrl);
      }

      const blobUrl = URL.createObjectURL(file);
      setPreviewUrl(blobUrl);

      // Read array buffer and parse metadata
      const arrayBuffer = await file.arrayBuffer();
      const tags = ExifReader.load(arrayBuffer);

      formatAndSetMetadata(tags);
    } catch (err) {
      console.error(err);
      setError("Failed to parse metadata from file");
    }
  };

  // Parse Image URL's
  const processRemoteUrl = async (url) => {
    try {
      setError(null);
      setPreviewUrl(url);

      // Parse filename safely
      try {
        const urlPath = new URL(url).pathname;
        const extractedName = urlPath.substring(urlPath.lastIndexOf("/") + 1);
        setFileName(extractedName || "Remote Image");
      } catch {
        setFileName("Remote Image");
      }

      // Fetch the image
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const blob = await response.blob();

      // Check if the file is actually an image
      if (!blob.type.startsWith("image/")) {
        throw new Error("The URL provided is not a valid image file.");
      }

      const arrayBuffer = await blob.arrayBuffer();
      const tags = ExifReader.load(arrayBuffer);
      formatAndSetMetadata(tags);
    } catch (err) {
      console.error(err);

      // Provide a descriptive error message to the user
      if (err.message.includes("HTTP error! Status: 404")) {
        setError("Image not found (404). Please check the link and try again.");
      } else if (err.message.includes("Failed to fetch")) {
        setError(
          "Unable to access the image. This is usually due to strict CORS security policies on the hosting server.",
        );
      } else {
        setError(err.message || "Failed to fetch or parse image URL.");
      }

      // Clear out stale previews/metadata on failure
      setPreviewUrl(null);
      setMetadata([]);
    }
  };

  /**
   * Format EXIF tags into a simplified object array, sort them
   * alphabetically by tag name, and update component state.
   *
   * @param {Object} tags - Raw metadata tags parsed by ExifReader.
   */
  const formatAndSetMetadata = (tags) => {
    const formattedData = Object.entries(tags)
      .map(([key, value]) => ({
        tag: key,
        value: value.description || value.value,
      }))
      // 🔤 Sort alphabetically by the tag string name
      .sort((a, b) => a.tag.localeCompare(b.tag));

    setMetadata(formattedData);
  };

  return (
    <div className="w-full flex flex-col gap-5">
      <h1 className="font-bold mb-5">MetaScan</h1>
      <FileCard
        onLocalFileSubmit={processLocalFile}
        onRemoteUrlSubmit={processRemoteUrl}
      />
      <DataCard
        metadata={metadata}
        fileName={fileName}
        previewUrl={previewUrl}
        error={error}
      />
    </div>
  );
}

export default App;
