import "@ui5/webcomponents-icons/dist/navigation-right-arrow.js";
import "@ui5/webcomponents-icons/dist/navigation-left-arrow.js";
import "@ui5/webcomponents-icons/dist/account.js";
import "@ui5/webcomponents-icons/dist/add.js";
import { useState } from "react";
import { Icon } from "@ui5/webcomponents-react";
import { useNavigate, useLocation } from "@tanstack/react-router";
import { useChats } from "@/hooks/chat";
import { useUser } from "@/hooks/user";
import ThemeToggle from "@/components/ThemeToggle";

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { chats } = useChats();
  const { user } = useUser();

  const activeChatId = location.pathname.startsWith("/chat/")
    ? location.pathname.split("/chat/")[1]?.split("/")[0]
    : undefined;

  const handleChatClick = (chatId: string) => {
    navigate({ to: "/chat/$chatId", params: { chatId } });
  };

  return (
    <aside
      className={`${
        collapsed ? "w-14" : "w-64"
      } flex flex-col h-full bg-surface transition-all border-border duration-200 ease-in-out overflow-hidden shadow-2xs`}
    >
      <div
        className={`flex items-center p-2 ${
          collapsed ? "justify-center" : "justify-between"
        }`}
      >
        {!collapsed && (
          <img src="/sap.png" alt="SAP" className="size-14 ml-1 select-none" />
        )}
        <button
          type="button"
          onClick={() => setCollapsed((c) => !c)}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="flex items-center justify-center w-8 h-8 rounded-md text-muted-foreground hover:bg-elevated hover:text-foreground transition-colors"
        >
          <Icon
            name={
              collapsed ? "navigation-right-arrow" : "navigation-left-arrow"
            }
            className="text-foreground"
          />
        </button>
      </div>

      <div className="px-2 pb-16 shrink-0">
        <button
          type="button"
          onClick={() => navigate({ to: "/welcome" })}
          title="New Chat"
          className={`flex items-center w-full rounded-md  text-foreground hover:bg-overlay active:bg-overlay transition-colors ${
            collapsed ? "justify-center h-10" : "gap-2 px-3 h-10"
          }`}
        >
          <Icon name="add" className="text-foreground" />
          {!collapsed && (
            <span className="text-sm font-medium truncate">New Chat</span>
          )}
        </button>
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden px-2 pt-2 pb-2">
        {!collapsed && (
          <>
            <div className="px-3 pt-2 pb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Conversations
            </div>
            <ul className="list-none m-0 p-0 flex flex-col gap-0.5">
              {chats.length === 0 && (
                <li className="px-3 py-2 text-sm text-muted-foreground">
                  No conversations yet
                </li>
              )}
              {chats.map((chat) => {
                const isActive = chat.chatId === activeChatId;
                return (
                  <li key={chat.chatId}>
                    <button
                      type="button"
                      onClick={() => handleChatClick(chat.chatId)}
                      title={chat.title}
                      className={`w-full text-left px-3 h-9 rounded-md text-sm truncate transition-colors ${
                        isActive
                          ? "bg-elevated text-foreground font-medium"
                          : "text-muted-foreground hover:bg-elevated hover:text-foreground"
                      }`}
                    >
                      {chat.title}
                    </button>
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </div>

      <div className="border-t border-border p-2 flex flex-col gap-1">
        <ThemeToggle collapsed={collapsed} />
        <div
          className={`flex items-center rounded-md text-foreground ${
            collapsed ? "justify-center h-10" : "gap-2 px-3 h-10"
          }`}
          title={user?.name || ""}
        >
          <Icon name="account" className="text-foreground" />
          {!collapsed && (
            <span className="text-sm font-medium truncate">
              {user?.name || ""}
            </span>
          )}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
