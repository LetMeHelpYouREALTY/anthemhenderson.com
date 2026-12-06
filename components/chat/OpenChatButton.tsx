"use client";

type OpenChatButtonProps = {
  label?: string;
  className?: string;
  eventName?: string;
};

export default function OpenChatButton({
  label = "Ask the Anthem Concierge",
  className = "",
  eventName = "anthem:open-chat",
}: OpenChatButtonProps) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(eventName))}
      className={className}
    >
      {label}
    </button>
  );
}
