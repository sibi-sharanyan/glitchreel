import { useQuery } from "@tanstack/react-query";
import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import RRWebPlayer from "./RrwebPlayer";
import {
  getBasicEvent,
  getConsoleEvents,
  getNetworkEvents,
} from "@/utils/common";
import BrowserDataPanel from "./BrowserDataPanel";
import { useMainStore } from "@/store";
import ReactPlayer from "react-player";

import Logo from "../assets/logo.svg";
import { Button } from "@/components/ui/button";
import { Clipboard, RefreshCcw } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import LoadingIndicator from "./LoadingIndicator";
import { supabase } from "@/main";
import { useAuth } from "./AuthProvider";
import UpgradeNotification from "./UpgradeNotification";

const convertBlobToString = (blob: Blob) => {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      resolve(reader.result as string);
    };
    reader.onerror = reject;
    reader.readAsText(blob);
  });
};

export default function RecordingPage() {
  const { user } = useAuth();

  const isOnFreePlan = true;

  const params = useParams();
  const { toast } = useToast();

  const {
    setConsoleEvents,
    setNetworkEvents,
    setBasicEvent,
    setBasicState,
    setCurrentVideoTime,
    setBasicInfo,
  } = useMainStore((state) => state);

  const { isLoading, data, error } = useQuery({
    queryKey: [params.recordingId],
    retry: false,
    queryFn: async () => {
      const { data, error } = await supabase.functions.invoke("get-recording", {
        body: {
          recordingId: params.recordingId,
        },
        method: "POST",
      });

      if (error) {
        throw error;
      }

      return {
        ...data,
      };
    },
  });

  useEffect(() => {
    if (isLoading || error) return;
    setConsoleEvents(getConsoleEvents(data?.browserEvents));
    setNetworkEvents(getNetworkEvents(data?.browserEvents));
    setBasicEvent(getBasicEvent(data?.browserEvents));

    if (data?.appState) {
      let basicState = {};

      if (typeof data.appState === "string") {
        try {
          basicState = JSON.parse(data.appState);
        } catch (error) {
          console.error("Error parsing app state", error);
        }
      } else {
        basicState = data.appState;
      }

      setBasicState(basicState);

      setBasicInfo(data.basicInfo);
    }
  }, [
    data,
    setConsoleEvents,
    setBasicState,
    isLoading,
    setNetworkEvents,
    setBasicEvent,
  ]);

  if (isLoading) return <LoadingIndicator />;

  if (error) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="bg-gray-50 flex space-x-10 shadow-2xl border w-full items-center justify-center max-w-md p-10">
          <div className="text-center">
            <div className="text-xl font-semibold text-red-600">
              Error loading recording
            </div>
            <div className="text-gray-400 mt-4 mb-10 text-sm">
              There was an error loading the recording. Please verify the link
              and try again.
            </div>
            <Button
              className="mt-4"
              onClick={() => {
                window.location.reload();
              }}
            >
              <RefreshCcw className="mr-2 h-4 w-4" />
              Reload
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen">
      {isOnFreePlan && <UpgradeNotification />}
      <div className="h-[calc(100%-0.7rem)]">
        <div className="flex items-center w-full justify-between pt-5">
          <img src={Logo} className="w-32 ml-6" />

          <Button
            className="mr-10"
            onClick={() => {
              navigator.clipboard.writeText(window.location.href);
              toast({
                title: "Link copied",
                description: "The link has been copied to your clipboard",
              });
            }}
          >
            <Clipboard className="mr-2 h-4 w-4" />
            Copy link
          </Button>
        </div>

        <div className="flex items-start pt-10 h-[calc(100%-8rem)]">
          <div className="w-2/3">
            <ReactPlayer
              url={data?.videoUrl}
              controls={true}
              width={"100%"}
              height={"100%"}
              onProgress={(e) => {
                setCurrentVideoTime(e.playedSeconds * 1000);
              }}
            />
          </div>
          <div className="w-[31%] ml-5 h-full">
            <BrowserDataPanel />
          </div>
        </div>
      </div>
    </div>
  );
}
