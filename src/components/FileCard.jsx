import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function FileCard({ onLocalFileSubmit, onRemoteUrlSubmit }) {
  const [fileValue, setFileValue] = useState("");
  const [urlValue, setUrlValue] = useState("");

  const fileInputRef = useRef(null);

  // Clear the URL text field whenever the user selects a local file
  const handleFileChange = (e) => {
    setFileValue(e.target.value);
    if (e.target.value) {
      setUrlValue("");
    }
  };

  // Clear the file picker selection whenever the user types a URL
  const handleUrlChange = (e) => {
    setUrlValue(e.target.value);
    if (e.target.value) {
      setFileValue("");
      // Drop the file link
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const localFile = fileInputRef.current?.files[0];
    const remoteUrl = urlValue.trim();

    if (localFile) {
      onLocalFileSubmit(localFile);
    } else if (remoteUrl) {
      onRemoteUrlSubmit(remoteUrl);
    }
  };

  return (
    <Card className="w-full py-10">
      <CardHeader>
        <CardTitle>Select Image</CardTitle>
        <CardDescription>
          Choose image file from your computer, or add image URL
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form id="load-image-form" onSubmit={handleSubmit} className="mb-10">
          <div className="flex flex-col gap-6">
            <div className="grid gap-2">
              <Label htmlFor="image-file">Image File</Label>
              <Input
                id="image-file"
                type="file"
                accept="image/*"
                ref={fileInputRef}
                value={fileValue}
                onChange={handleFileChange}
              />
            </div>
            <div className="font-bold">OR</div>
            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="image-url">Image URL</Label>
              </div>
              <Input
                id="image-url"
                type="url"
                placeholder="https://example.com/photo.jpg"
                value={urlValue}
                onChange={handleUrlChange}
              />
            </div>
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex-col gap-2 mt-auto">
        <Button type="submit" form="load-image-form" className="w-full">
          Load Image
        </Button>
      </CardFooter>
    </Card>
  );
}

export default FileCard;
