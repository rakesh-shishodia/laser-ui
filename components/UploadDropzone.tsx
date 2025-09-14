

"use client";
import { useCallback, useState } from "react";
import { setLS } from "@/lib/storage";
import { useRouter } from "next/navigation";

type UIFile = { filename: string; sizeKB: number };

export default function UploadDropzone() {
  const [files, setFiles] = useState<UIFile[]>([]);
  const router = useRouter();

  const onFiles = useCallback((list: FileList | null) => {
    if (!list) return;
    const arr: UIFile[] = Array.from(list).map((f) => ({
      filename: f.name,
      sizeKB: Math.round(f.size / 1024),
    }));
    setFiles(arr);
  }, []);

  return (
    <div className="space-y-6">
      <div
        className="rounded-2xl border border-gray-200 bg-white p-10 text-center"
        onDragOver={(e) => {
          e.preventDefault();
        }}
        onDrop={(e) => {
          e.preventDefault();
          onFiles(e.dataTransfer.files);
        }}
      >
        <p className="text-xl font-semibold">Drag & drop DXF/DWG here</p>
        <p className="text-gray-600 mt-2">or</p>
        <div className="mt-4">
          <input
            type="file"
            accept=".dxf,.dwg"
            multiple
            onChange={(e) => onFiles(e.target.files)}
            className="block w-full text-sm"
          />
        </div>
      </div>

      {files.length > 0 && (
        <div className="rounded-2xl border border-gray-200 bg-white p-6">
          <table className="w-full text-sm">
            <thead className="text-gray-500">
              <tr>
                <th className="text-left">File</th>
                <th className="text-left">Size</th>
              </tr>
            </thead>
            <tbody>
              {files.map((f) => (
                <tr key={f.filename} className="border-t">
                  <td className="py-2">{f.filename}</td>
                  <td className="py-2">{f.sizeKB} KB</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-4">
            <button
              onClick={() => {
                setLS("ui.uploadFiles", files);
                router.push("/quote");
              }}
              className="inline-flex items-center rounded-lg bg-black px-4 py-2 text-white hover:bg-neutral-800"
            >
              Continue →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}