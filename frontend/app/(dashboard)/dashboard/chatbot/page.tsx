"use client";

import axios from "axios";
import { useEffect, useRef, useState } from "react";
import {
  Bot,
  Send,
  User,
  Sparkles,
} from "lucide-react";

export default function Page() {
  const [message, setMessage] =
    useState("");

  const [chat, setChat] = useState<
    any[]
  >([
    {
      role: "ai",
      text: "Hello 👋 Ask me about attendance, salary, employees or reports.",
    },
  ]);

  const [loading, setLoading] =
    useState(false);

  const bottomRef =
    useRef<HTMLDivElement>(null);

  const quickQuestions = [
    "Imisa maanta present ah?",
    "Total salary?",
    "Who is absent today?",
    "Imisa employee ayaan leeyahay?",
  ];

  const sendMessage = async (
    text?: string
  ) => {
    const userMessage =
      text || message;

    if (!userMessage.trim())
      return;

    setChat((prev) => [
      ...prev,
      {
        role: "user",
        text: userMessage,
      },
    ]);

    setMessage("");
    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:8000/api/v1/chat",
        {
          message: userMessage,
        },
        {
          withCredentials: true,
          headers: {
            "Content-Type":
              "application/json",
          },
        }
      );

      setChat((prev) => [
        ...prev,
        {
          role: "ai",
          text:
            res.data?.reply ||
            "No response",
        },
      ]);
    } catch (error: any) {
      setChat((prev) => [
        ...prev,
        {
          role: "ai",
          text:
            error?.response
              ?.data?.message ||
            "Something went wrong",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    bottomRef.current?.scrollIntoView(
      {
        behavior: "smooth",
      }
    );
  }, [chat, loading]);

  return (
    <div className="h-screen bg-gradient-to-br from-slate-100 via-white to-blue-50 p-2 sm:p-4">
      <div className="h-full max-w-5xl mx-auto bg-white rounded-3xl shadow-xl border overflow-hidden flex flex-col">
        {/* HEADER */}
        <div className="border-b px-4 sm:px-6 py-4 bg-white/90 backdrop-blur">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow">
              <Sparkles className="w-5 h-5" />
            </div>

            <div>
              <h1 className="text-lg sm:text-xl font-bold text-gray-800">
                AI Chatbot
              </h1>
              <p className="text-sm text-gray-500">
                Smart business assistant
              </p>
            </div>
          </div>
        </div>

        {/* CHAT AREA */}
        <div className="flex-1 overflow-y-auto px-3 sm:px-6 py-4 space-y-4 bg-gray-50">
          {chat.map((c, i) => (
            <div
              key={i}
              className={`flex ${
                c.role === "user"
                  ? "justify-end"
                  : "justify-start"
              }`}
            >
              <div
                className={`max-w-[85%] sm:max-w-[75%] rounded-2xl px-4 py-3 shadow-sm ${
                  c.role === "user"
                    ? "bg-blue-600 text-white rounded-br-md"
                    : "bg-white text-gray-800 border rounded-bl-md"
                }`}
              >
                <div className="flex gap-2 items-start">
                  <div className="mt-0.5 shrink-0">
                    {c.role ===
                    "user" ? (
                      <User className="w-4 h-4" />
                    ) : (
                      <Bot className="w-4 h-4 text-blue-600" />
                    )}
                  </div>

                  <p className="text-sm leading-6 whitespace-pre-wrap">
                    {c.text}
                  </p>
                </div>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="bg-white border px-4 py-3 rounded-2xl shadow-sm text-sm text-gray-500 animate-pulse">
                AI is thinking...
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* QUICK QUESTIONS */}
        <div className="border-t px-3 sm:px-6 py-3 bg-white">
          <div className="flex flex-wrap gap-2">
            {quickQuestions.map(
              (item) => (
                <button
                  key={item}
                  onClick={() =>
                    sendMessage(
                      item
                    )
                  }
                  className="text-xs sm:text-sm px-3 py-2 rounded-full border bg-gray-50 hover:bg-blue-50 hover:border-blue-300 transition"
                >
                  {item}
                </button>
              )
            )}
          </div>
        </div>

        {/* INPUT */}
        <div className="border-t bg-white px-3 sm:px-6 py-3">
          <div className="flex items-center gap-2">
            <input
              value={message}
              onChange={(e) =>
                setMessage(
                  e.target.value
                )
              }
              onKeyDown={(e) => {
                if (
                  e.key ===
                  "Enter"
                ) {
                  sendMessage();
                }
              }}
              placeholder="Ask something..."
              className="flex-1 h-12 rounded-xl border px-4 text-sm outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button
              onClick={() =>
                sendMessage()
              }
              disabled={loading}
              className="h-12 w-12 rounded-xl bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 transition disabled:opacity-50"
            >
              {loading ? (
                "..."
              ) : (
                <Send className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
