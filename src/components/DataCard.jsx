import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

function DataCard({ metadata = [], fileName, previewUrl, error }) {
  const hasMetadata = metadata.length > 0;

  return (
    <Card className="w-full py-10">
      <CardHeader>
        <CardTitle>MetaScan Results</CardTitle>
        <CardDescription>
          {hasMetadata && fileName
            ? `Displaying metadata for ${fileName}`
            : "Load a file to view its embedded metadata tags"}
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col gap-6 pb-6">
        {/* Image Preview */}
        {previewUrl && (
          <div className="relative w-full aspect-square rounded-md overflow-hidden border bg-muted/20 flex items-center justify-center">
            <img
              src={previewUrl}
              alt="Preview"
              loading="lazy"
              className="absolute max-w-full max-h-full object-contain p-2"
              onError={(e) => {
                // Prevents a broken image icon if the URL completely 404s
                e.target.style.display = "none";
              }}
            />
          </div>
        )}

        {error ? (
          <div
            className="p-4 text-sm text-red-800 rounded-lg bg-red-50 dark:bg-gray-800 dark:text-red-400 border border-red-200"
            role="alert"
          >
            <span className="font-medium">Error:</span> {error}
          </div>
        ) : hasMetadata ? (
          /* Metadata Table */
          <div className="rounded-md border relative">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-50">Data Tag</TableHead>
                  <TableHead>Value</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {metadata.map((el, index) => (
                  <TableRow key={`${el.tag}-${index}`}>
                    <TableCell className="font-medium text-muted-foreground">
                      {el.tag}
                    </TableCell>
                    <TableCell className="break-all">{el.value}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        ) : (
          /* Awaiting Image Prompt Empty State */
          <div className="flex flex-col items-center justify-center border border-dashed rounded-md bg-muted/20 text-center p-6 text-muted-foreground min-h-125">
            <p className="text-sm font-medium">No Metadata Loaded</p>
            <p className="text-xs max-w-62.5 mt-1">
              Select a JPEG, HEIC, or WebP file to parse embedded EXIF
              properties locally.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default DataCard;
