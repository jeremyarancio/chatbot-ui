import ChatBox from "@/components/ChatBox";
import Greetings from "@/components/Greetings";
import { useChat } from "@/hooks/chat";
import { useSearch } from "@tanstack/react-router";
import { useState } from "react";

const Landing = () => {
  const { docIds } = useSearch({ strict: false });
  const { sendRequest } = useChat();
  const [selectedDocIds, setSelectedDocIds] = useState<string[]>(docIds || []);

  return (
    <div className="flex flex-col items-center h-screen max-w-2xl mx-auto gap-6">
      <div className="flex flex-col items-center gap-3 mt-auto">
        <Greetings />

        <ChatBox
          onSubmit={sendRequest}
          selectedDocIds={selectedDocIds}
          onChangeDocIds={setSelectedDocIds}
          placeholder="How can I help you today?"
        />
      </div>
      <p className="mt-auto pb-4 text-center text-sm text-gray-400">
        Files should be organized properly to ensure accurate answers. The AI
        may also be wrong. Always verify results.
      </p>
    </div>
  );
};

export default Landing;
