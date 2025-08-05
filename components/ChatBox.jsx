import { useState } from "react";
import Image from "next/image";
import SendImg from "@/assets/send.png"; // Adjust path if needed
import FormInput from "@/components/FormInput";
import Button from "@/components/Button";

const ChatBox = ({ onSend }) => {
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setMessage(e.target.value);
  };

  const handleSend = () => {
    const trimmedMessage = message.trim();
    if (!trimmedMessage) return;

    onSend(trimmedMessage); // Call parent handler
    setMessage(""); // Clear input
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex items-center w-full border-t p-2">
      <div className="flex-1">
        <FormInput
          placeholder="Wpisz swoją wiadomość"
          className="rounded-tr-none rounded-br-none h-[42px]"
          type="text"
          value={message}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
        />
      </div>
      <Button
        className={`rounded-tl-none rounded-bl-none ${
          !message.trim()
            ? "bg-gray-400 cursor-not-allowed hover:bg-gray-400"
            : ""
        }`}
        onClick={handleSend}
        disabled={!message.trim()}
      >
        <Image src={SendImg} alt="Send" height={20} width={20} />
      </Button>
    </div>
  );
};

export default ChatBox;
