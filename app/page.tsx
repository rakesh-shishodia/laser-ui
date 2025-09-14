import UploadDropzone from "@/components/UploadDropzone";
export default function HomePage() {
  return (
    <main className="min-h-screen bg-neutral-50">
      <nav className="border-b bg-white">
        <div className="mx-auto max-w-5xl px-6 h-14 flex items-center gap-4">
          <b>Laser UI</b>
          <a href="/quote" className="text-sm text-gray-700 hover:underline">Quote</a>
          <a href="/operator" className="text-sm text-gray-700 hover:underline">Operator</a>
        </div>
      </nav>
      <section className="mx-auto max-w-5xl px-6 py-10">
        <h1 className="text-3xl font-semibold">Upload. Price. Cut.</h1>
        <p className="text-gray-600 mt-2">UI-only prototype with mocked actions.</p>
        <div className="mt-8">
          <UploadDropzone />
        </div>
      </section>
    </main>
  );
}