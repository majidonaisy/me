"use client";

import {
  useState,
  useRef,
  useEffect,
  useCallback,
  useMemo,
  KeyboardEvent,
} from "react";
import { useTheme } from "next-themes";
import { Card } from "@/components/ui/card";
import { X, Minus, Square } from "lucide-react";
import {
  commands,
  findCommand,
  getSuggestions,
  findClosestCommand,
  getWelcomeMessage,
  CommandHelpers,
} from "@/lib/terminal-commands";

interface TerminalLine {
  id: number;
  content: string;
  type: "input" | "output" | "error";
}

interface TerminalProps {
  onClose?: () => void;
  isOpen?: boolean;
}

export function Terminal({ onClose, isOpen = true }: TerminalProps) {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [lines, setLines] = useState<TerminalLine[]>([
    {
      id: 0,
      content: getWelcomeMessage(),
      type: "output",
    },
  ]);
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [lineCounter, setLineCounter] = useState(0);

  const inputRef = useRef<HTMLInputElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);
  const { theme, setTheme } = useTheme();

  // Auto-scroll to bottom
  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [lines]);

  // Focus input when terminal is clicked
  const focusInput = useCallback(() => {
    inputRef.current?.focus();
  }, []);

  // Memoized clear terminal function
  const clearTerminal = useCallback(() => {
    setLines([]);
  }, []);

  // Memoized command helpers
  const helpers: CommandHelpers = useMemo(
    () => ({
      scrollTo: (sectionId: string) => {
        document
          .getElementById(sectionId)
          ?.scrollIntoView({ behavior: "smooth" });
      },
      openUrl: (url: string) => {
        window.open(url, "_blank");
      },
      toggleTheme: () => {
        setTheme(theme === "dark" ? "light" : "dark");
      },
      clearTerminal,
      closeTerminal: () => {
        onClose?.();
      },
    }),
    [theme, setTheme, clearTerminal, onClose],
  );

  // Execute command
  const executeCommand = useCallback(
    (cmd: string) => {
      const trimmedCmd = cmd.trim();
      const newLineId = lineCounter + 1;
      setLineCounter(newLineId);

      // Add input line
      const inputLine: TerminalLine = {
        id: newLineId,
        content: `<span class="text-green-400">guest@portfolio</span>:<span class="text-emerald-400">~</span>$ ${trimmedCmd}`,
        type: "input",
      };

      if (!trimmedCmd) {
        setLines((prev) => [...prev, inputLine]);
        return;
      }

      // Parse command and args
      const [commandName, ...args] = trimmedCmd.split(" ");
      const command = findCommand(commandName.toLowerCase());

      let outputLine: TerminalLine;

      if (command) {
        const result = command.action(args, helpers);
        outputLine = {
          id: newLineId + 0.5,
          content: result || "",
          type: "output",
        };
      } else {
        const suggestion = findClosestCommand(commandName);
        const suggestionText = suggestion
          ? `\n<span class="text-muted-foreground">Did you mean: <span class="text-green-400">${suggestion}</span>?</span>`
          : "";
        outputLine = {
          id: newLineId + 0.5,
          content: `<span class="text-red-400">Command not found: ${commandName}</span>${suggestionText}\n<span class="text-muted-foreground">Type 'help' for available commands.</span>`,
          type: "error",
        };
      }

      setLines((prev) => [...prev, inputLine, outputLine]);

      // Add to history
      if (trimmedCmd) {
        setHistory((prev) => [
          ...prev.filter((h) => h !== trimmedCmd),
          trimmedCmd,
        ]);
        setHistoryIndex(-1);
      }
    },
    [lineCounter, helpers],
  );

  // Handle input change and update suggestions
  const handleInputChange = useCallback((value: string) => {
    setInput(value);
    if (value) {
      const suggestions = getSuggestions(value);
      if (suggestions.length === 1 && suggestions[0] !== value) {
        setSuggestion(suggestions[0]);
      } else {
        setSuggestion(null);
      }
    } else {
      setSuggestion(null);
    }
  }, []);

  // Handle keyboard events
  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLInputElement>) => {
      switch (e.key) {
        case "Enter":
          executeCommand(input);
          setInput("");
          setSuggestion(null);
          break;

        case "Tab":
          e.preventDefault();
          if (suggestion) {
            setInput(suggestion);
            setSuggestion(null);
          } else {
            const suggestions = getSuggestions(input);
            if (suggestions.length === 1) {
              setInput(suggestions[0]);
            } else if (suggestions.length > 1) {
              // Show suggestions
              const newLineId = lineCounter + 1;
              setLineCounter(newLineId);
              setLines((prev) => [
                ...prev,
                {
                  id: newLineId,
                  content: `<span class="text-muted-foreground">Suggestions: ${suggestions.join(", ")}</span>`,
                  type: "output",
                },
              ]);
            }
          }
          break;

        case "ArrowUp":
          e.preventDefault();
          if (history.length > 0) {
            const newIndex =
              historyIndex < history.length - 1
                ? historyIndex + 1
                : historyIndex;
            setHistoryIndex(newIndex);
            setInput(history[history.length - 1 - newIndex] || "");
          }
          break;

        case "ArrowDown":
          e.preventDefault();
          if (historyIndex > 0) {
            const newIndex = historyIndex - 1;
            setHistoryIndex(newIndex);
            setInput(history[history.length - 1 - newIndex] || "");
          } else if (historyIndex === 0) {
            setHistoryIndex(-1);
            setInput("");
          }
          break;

        case "Escape":
          setInput("");
          setSuggestion(null);
          break;

        case "l":
          if (e.ctrlKey) {
            e.preventDefault();
            clearTerminal();
          }
          break;
      }
    },
    [
      input,
      suggestion,
      history,
      historyIndex,
      lineCounter,
      clearTerminal,
      executeCommand,
    ],
  );

  if (!isOpen) return null;

  return (
    <Card
      className="mx-auto w-full max-w-4xl overflow-hidden border-muted bg-card/95 backdrop-blur-sm"
      onClick={focusInput}
    >
      {/* Terminal Header */}
      <div className="flex items-center justify-between border-b border-muted bg-muted/50 px-3 sm:px-4 py-2">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <button
              onClick={onClose}
              className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-red-500 transition-opacity hover:opacity-80"
              aria-label="Close terminal"
            />
            <button
              className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-yellow-500 transition-opacity hover:opacity-80"
              aria-label="Minimize"
            ></button>
            <button
              className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-green-500 transition-opacity hover:opacity-80"
              aria-label="Maximize"
            ></button>
          </div>
        </div>
        <span className="font-mono text-[10px] sm:text-xs text-muted-foreground">
          guest@portfolio:~
        </span>
        <div className="flex gap-2">
          <Minus className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
          <Square className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-muted-foreground" />
          <X className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
        </div>
      </div>

      {/* Terminal Output */}
      <div
        ref={outputRef}
        className="h-64 overflow-y-auto bg-background/50 p-3 font-mono text-xs sm:text-sm sm:p-4 md:h-96"
      >
        {lines.map((line) => (
          <div
            key={line.id}
            className="whitespace-pre-wrap break-words"
            dangerouslySetInnerHTML={{ __html: line.content }}
          />
        ))}

        {/* Input Line */}
        <div className="flex items-start sm:items-center flex-wrap sm:flex-nowrap">
          <span
            className="whitespace-pre text-xs sm:text-sm"
            dangerouslySetInnerHTML={{
              __html:
                '<span class="text-green-400">guest</span>:<span class="text-emerald-400">~</span>$ ',
            }}
          />
          <div className="relative flex-1">
            {/* Hidden input for capturing keystrokes */}
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => handleInputChange(e.target.value)}
              onKeyDown={(e) =>
                handleKeyDown(e as React.KeyboardEvent<HTMLInputElement>)
              }
              className="absolute inset-0 w-full bg-transparent caret-transparent text-transparent outline-none"
              autoFocus
              spellCheck={false}
              autoComplete="off"
              aria-label="Terminal input"
            />
            {/* Visible text with cursor */}
            <span className="pointer-events-none">
              {input}
              <span className="terminal-cursor inline-block h-4 w-2 bg-green-400 align-middle" />
            </span>
            {suggestion && input && (
              <span className="pointer-events-none text-green-400/25 select-none">
                {suggestion.slice(input.length)}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Terminal Footer */}
      <div className="border-t border-muted bg-muted/30 px-3 sm:px-4 py-1.5">
        <p className="font-mono text-[10px] sm:text-xs text-muted-foreground">
          <span className="hidden sm:inline">
            <span className="text-green-400/70">Tab</span> autocomplete •{" "}
            <span className="text-green-400/70">↑↓</span> history •{" "}
            <span className="text-green-400/70">Ctrl+L</span> clear
          </span>
          <span className="sm:hidden">
            Type <span className="text-green-400/70">help</span> for commands
          </span>
        </p>
      </div>
    </Card>
  );
}
