import { create } from 'zustand'

interface MainStore {
    isRecording: boolean,
    setIsRecording: (isRecording: boolean) => void,
    browserEvents: any[],
    setRrwebEvents: (browserEvents: any[]) => void,
    pushRrwebEvent: (browserEvent: any) => void,
    browserStopFn: () => void,
    setRrwebStopFn: (browserStopFn: () => void) => void,
}

export const useMainStore = create<MainStore>((set, get) => ({
    isRecording: false,
    setIsRecording: (isRecording) => set({ isRecording }),
    browserEvents: [],
    setRrwebEvents: (browserEvents) => set({ browserEvents }),
    pushRrwebEvent: (browserEvent) => {
        const browserEvents = get().browserEvents
        browserEvents.push(browserEvent)

        set({ browserEvents })
    },
    browserStopFn: () => { },
    setRrwebStopFn: (browserStopFn) => set({ browserStopFn }),
}))