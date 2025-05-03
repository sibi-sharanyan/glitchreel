import { Session } from "@supabase/supabase-js";
import { create } from "zustand";

type LogLevel = "info" | "log" | "warn" | "error";
export interface ConsoleEvent {
  level: LogLevel;
  trace: string[];
  payload: string[];
  timestamp: number;
}

interface NetworkEvent {
  url: string;
  method: string;
  requestHeaders: Record<string, string>;
  requestBody: string;
  responseHeaders: Record<string, string>;
  responseBody: string;
  status: number;
  requestType: string;
  timestamp: number;
}

interface Request {
  url: string;
  method: string;
  requestHeaders: Record<string, string>;
  requestBody: string;
  responseHeaders: Record<string, string>;
  responseBody: string;
  status: number;
  requestType: string;
}

interface BasicData {
  ip: string;
  hostname: string;
  city: string;
  region: string;
  country: string;
  loc: string;
  org: string;
  postal: string;
  timezone: string;
}

interface MainStore {
  consoleEvents: ConsoleEvent[];
  setConsoleEvents: (events: ConsoleEvent[]) => void;
  networkEvents: NetworkEvent[];
  setNetworkEvents: (events: NetworkEvent[]) => void;
  basicEvent: Record<string, any>;
  setBasicEvent: (event: BasicData) => void;
  selectedRequest: Request | null;
  basicState: Record<string, any>;
  setBasicState: (state: Record<string, any>) => void;
  basicInfo: Record<string, any>;
  setBasicInfo: (info: Record<string, any>) => void;
  setSelectedRequest: (request: Request | null) => void;
  session: Session | null;
  setSession: (session: Session | null) => void;
  currentVideoTime: number;
  setCurrentVideoTime: (time: number) => void;
}

export const useMainStore = create<MainStore>((set) => ({
  consoleEvents: [],
  setConsoleEvents: (events) => set({ consoleEvents: events }),
  networkEvents: [],
  setNetworkEvents: (events) => set({ networkEvents: events }),
  basicEvent: {},
  setBasicEvent: (event) => set({ basicEvent: event }),
  basicState: {},
  setBasicState: (state) => set({ basicState: state }),
  selectedRequest: null,
  setSelectedRequest: (request) => set({ selectedRequest: request }),
  session: null,
  setSession: (session) => set({ session }),
  currentVideoTime: 0,
  setCurrentVideoTime: (time) => set({ currentVideoTime: time }),
  basicInfo: {},
  setBasicInfo: (info) => set({ basicInfo: info }),
}));
