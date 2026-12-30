import { useState, type FormEvent } from "react";

interface ReplyBoxProps {
  // El padre decide QUÉ hacer con el texto (llamar a la API, actualizar la lista).
  // ReplyBox solo se encarga del formulario.
  onSend: (content: string) => Promise<void>;
}

export function ReplyBox({ onSend }: ReplyBoxProps) {
  const [content, setContent] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    // Sin esto, el navegador recargaría la página al enviar el formulario.
    event.preventDefault();

    const trimmed = content.trim();
    if (!trimmed) {
      setError("Write a message before sending.");
      return;
    }

    setIsSending(true);
    setError(null);
    try {
      await onSend(trimmed);
      setContent(""); // Limpiamos el cuadro solo si el envío salió bien.
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not send the message.",
      );
    } finally {
      setIsSending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 border-t border-gray-200 pt-4">
      <label
        htmlFor="reply"
        className="mb-2 block text-sm font-medium text-gray-700"
      >
        Reply to client
      </label>
      <textarea
        id="reply"
        rows={3}
        value={content}
        onChange={(event) => {
          setContent(event.target.value);
          if (error) setError(null);
        }}
        disabled={isSending}
        placeholder="Write your reply..."
        className="w-full rounded-lg border border-gray-300 p-3 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 disabled:bg-gray-50"
      />
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
      <div className="mt-2 flex justify-end">
        <button
          type="submit"
          disabled={isSending}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSending ? "Sending..." : "Send reply"}
        </button>
      </div>
    </form>
  );
}
