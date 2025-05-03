import { EventType } from "rrweb";
import * as dayjs from "dayjs";
import duration from "dayjs/plugin/duration";

dayjs.extend(duration);

export const getConsoleEvents = (events: any[]) => {
  return events.filter((event) => {
    return event.eventType === "console";
  });
};
export const getNetworkEvents = (events: any[]) => {
  return events.filter((event) => {
    return event.eventType === "network";
  });
};

export const getBasicEvent = (events: any[]) => {
  return events.find((event) => {
    return event.eventType === "basic";
  });
};

export const getDuration = (seconds: number) => {
  return dayjs.duration(seconds, "seconds").format("mm:ss");
};

export const getClosestEvent = (events: any[] = [], time: number) => {
  return events.reduce((prev, curr) => {
    if (
      curr.timestamp <= time &&
      (prev.timestamp > time || time - curr.timestamp < time - prev.timestamp)
    ) {
      return curr;
    }
    return prev;
  }, events[0]);
};
