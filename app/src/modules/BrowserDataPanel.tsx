import React, { useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useMainStore } from "@/store";
import LogEntry from "./LogEntry";
import NetworkTab from "./NetworkTab";
import BasicInfoTab from "./BasicInfoTab";
import { getClosestEvent } from "@/utils/common";

export default function BrowserDataPanel() {
  const [closestConsoleEvent, setClosestConsoleEvent] = React.useState<any>();
  const [closestNetworkEvent, setClosestNetworkEvent] = React.useState<any>();
  const { consoleEvents, currentVideoTime, networkEvents } = useMainStore((state) => state);

  useEffect(() => {
    setClosestConsoleEvent(getClosestEvent(consoleEvents, currentVideoTime));
    setClosestNetworkEvent(getClosestEvent(networkEvents, currentVideoTime));
  }, [currentVideoTime]);

  return (
    <Tabs defaultValue="info" className="w-full h-full">
      <TabsList>
        <TabsTrigger value="info">Info</TabsTrigger>
        <TabsTrigger value="console">Console</TabsTrigger>
        <TabsTrigger value="network">Network</TabsTrigger>
      </TabsList>
      <TabsContent value="info" className="h-full">
        <BasicInfoTab />
      </TabsContent>
      <TabsContent className="h-full" value="console">
        <div className="border h-full overflow-y-auto">
          {consoleEvents.map((event, index) => {
            return <LogEntry key={index} logItem={event} closestConsoleEvent={closestConsoleEvent} />;
          })}
        </div>
      </TabsContent>
      <TabsContent value="network" className="h-full">
        <NetworkTab closestNetworkEvent={closestNetworkEvent} />
      </TabsContent>
    </Tabs>
  );
}
