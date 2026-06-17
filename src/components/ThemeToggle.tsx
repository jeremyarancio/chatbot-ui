import "@ui5/webcomponents-icons/dist/dark-mode.js";
import "@ui5/webcomponents-icons/dist/light-mode.js";
import { Icon } from "@ui5/webcomponents-react";
import { useTheme } from "@/hooks/theme";

type Props = {
  collapsed?: boolean;
};

const ThemeToggle = ({ collapsed = false }: Props) => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  const label = isDark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      title={label}
      aria-label={label}
      className={`flex items-center rounded-md text-muted-foreground hover:bg-elevated hover:text-foreground transition-colors ${
        collapsed ? "justify-center w-8 h-8" : "gap-2 px-3 h-10 w-full"
      }`}
    >
      <Icon
        name={isDark ? "light-mode" : "dark-mode"}
        style={{ color: "currentColor" }}
      />
      {!collapsed && (
        <span className="text-sm font-medium truncate">
          {isDark ? "Light mode" : "Dark mode"}
        </span>
      )}
    </button>
  );
};

export default ThemeToggle;
