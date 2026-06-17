const ChatSkeleton = () => {
  return (
    <div className="flex flex-col gap-3 px-5 items-center">
      <div className="flex flex-col gap-2 py-10 pb-40 w-full max-w-3xl animate-pulse">
        {/* user message */}
        <div className="p-2 self-end">
          <div className="inline-block p-4 mb-3 min-w-32 max-w-160 bg-elevated rounded-2xl">
            <div className="h-4 w-64 bg-elevated rounded mb-2" />
            <div className="h-4 w-40 bg-elevated rounded" />
          </div>
        </div>

        {/* assistant message */}
        <div className="p-2 self-center w-full">
          <div className="w-full p-4 space-y-2">
            <div className="h-4 w-11/12 bg-elevated rounded" />
            <div className="h-4 w-10/12 bg-elevated rounded" />
            <div className="h-4 w-9/12 bg-elevated rounded" />
            <div className="h-4 w-7/12 bg-elevated rounded" />
          </div>
        </div>

        {/* user message */}
        <div className="p-2 self-end">
          <div className="inline-block p-4 mb-3 min-w-32 max-w-160 bg-elevated rounded-2xl">
            <div className="h-4 w-48 bg-elevated rounded" />
          </div>
        </div>

        {/* assistant message */}
        <div className="p-2 self-center w-full">
          <div className="w-full p-4 space-y-2">
            <div className="h-4 w-10/12 bg-elevated rounded" />
            <div className="h-4 w-9/12 bg-elevated rounded" />
            <div className="h-4 w-6/12 bg-elevated rounded" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatSkeleton;
