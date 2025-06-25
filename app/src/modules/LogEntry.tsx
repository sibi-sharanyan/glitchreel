import { ConsoleEvent } from "@/store";
import React from "react";

export default function LogEntry({ logItem, closestConsoleEvent }: { logItem: ConsoleEvent, closestConsoleEvent: ConsoleEvent }) {
  const { level, payload, trace } = logItem;

  // Define a mapping for log levels to their corresponding classes
  const logLevelClasses = {
    info: {
      bg: "bg-gray-100",
      text: "text-black",
      traceText: "text-black",
    },
    log: {
      bg: "bg-gray-50",
      text: "text-black",
      traceText: "text-black",
    },
    warn: {
      bg: "bg-yellow-100",
      text: "text-yellow-800",
      traceText: "text-yellow-600",
    },
    error: {
      bg: "bg-red-50",
      text: "text-red-600",
      traceText: "text-red-600",
    },
  };

  const classes = logLevelClasses[level] || {};

  return (
    <div className={`p-3 text-sm ${classes.bg} mb-0.5 ${closestConsoleEvent && closestConsoleEvent.timestamp === logItem.timestamp ? 'border-2 border-purple-900' : ''}`}>
      <div className={`${classes.text} break-words line-clamp-4`}>
        {payload.join("")}
      </div>
      <div className={`pl-10 mt-1.5 ${classes.traceText}`}>
        {trace.map((traceItem, index) => (
          <div key={index} className="text-xs break-words">
            {traceItem}
          </div>
        ))}
      </div>
    </div>
  );
}
