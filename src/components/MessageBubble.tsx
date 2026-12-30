import type { Message } from "../types/ticket";

interface MessageBubbleProps {
  message: Message;
  authorName: string;
}

export function MessageBubble({ message, authorName }: MessageBubbleProps) {
  const isAgent = message.authorType === "agent";

  return (
    <div className={`flex ${isAgent ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[75%] rounded-lg px-4 py-2 ${
          isAgent ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-800"
        }`}
      >
        <p className="text-xs font-semibold opacity-80">{authorName}</p>
        <p className="mt-1">{message.content}</p>
        <p className="mt-1 text-right text-xs opacity-70">
          {new Date(message.createdAt).toLocaleString(undefined, {
            dateStyle: "short",
            timeStyle: "short",
          })}
        </p>
      </div>
    </div>
  );
}
