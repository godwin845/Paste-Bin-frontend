import { getPaste } from "@/lib/api";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function PastePage({ params }: PageProps) {
  const { id } = await params;

  let paste;
  try {
    paste = await getPaste(id);
  } catch {
    notFound();
  }

  return (
    <main className="mx-auto mt-10 max-w-[700px] px-4">
      <h1 className="mb-4 text-2xl font-bold">📄 Paste</h1>

      <pre className="rounded-lg bg-black p-5 font-mono text-green-400 whitespace-pre-wrap break-words">
        {paste.content}
      </pre>

      <p className="mt-3 text-sm text-zinc-400">
        👁 Views: {paste.views}
      </p>

      {paste.expiresAt && (
        <p className="text-sm text-zinc-400">
          ⏳ Expires: {new Date(paste.expiresAt).toLocaleString()}
        </p>
      )}
    </main>
  );
}