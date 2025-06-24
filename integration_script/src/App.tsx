import { StopCircle, X } from "lucide-react";
import { useMainStore } from "./store";
import { createClient } from "@supabase/supabase-js";
import { browserConsoleRecord } from "./plugins/console-record";
import { getRecordNetworkPlugin } from "./plugins/record";
import { generateUUID, getClientDetails, replaceSecrets } from "./utils";
import { useEffect, useState } from "react";
import { loadingGif } from "./loading";
import fixWebmDuration from "fix-webm-duration";

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_PROJECT_URL,
  import.meta.env.VITE_SUPABASE_API_KEY
);

let browserEvents = [] as any[];
let mediaRecorder: MediaRecorder;
let videoChunks = [] as Blob[];

const maxRetries = 3;
const retryDelay = 1000; // 1 second delay between retries

const getSupportedMimeType = () => {
  const possibleTypes = [
    "video/webm;codecs=vp8,opus",
    "video/webm;codecs=vp9,opus",
    "video/webm;codecs=vp8",
    "video/webm;codecs=vp9",
    "video/webm",
  ];

  return (
    possibleTypes.find((type) => MediaRecorder.isTypeSupported(type)) || ""
  );
};

let apiKey = "";

document.addEventListener("DOMContentLoaded", function () {
  const scriptTag = document.getElementById("glitch-reel-script");
  const _apiKey = scriptTag?.getAttribute("glitch-reel-api-key");

  apiKey = _apiKey || apiKey;
});

let startTime = 0;
let endTime = 0;

declare global {
  interface Window {
    GlitchReel: {
      username: string;
      state: Record<string, string>;
    };
  }
}

window.GlitchReel = {
  username: "anonymous",
  state: {},
};

function App() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isBeingSaved, setIsBeingSaved] = useState(false);

  useEffect(() => {
    window.GlitchReel.start = (username?: string, state?: any) => {
      setIsDialogOpen(true);

      if (username) {
        window.GlitchReel.username = username;
      }

      if (state) {
        window.GlitchReel.state = state;
      }
    };

    return () => {
      delete window.GlitchReel.start; // Clean up when component unmounts
    };
  }, []);

  const { isRecording, setIsRecording } = useMainStore((state) => state);

  const handleRecorderError = async (retryCount: number) => {
    if (mediaRecorder && mediaRecorder.state !== "inactive") {
      mediaRecorder.stream.getTracks().forEach((track) => track.stop());
      mediaRecorder.stop();
    }
    setIsRecording(false);
    if (retryCount < maxRetries) {
      console.log(
        `Retrying to start recording after error... Attempt ${retryCount + 1}`
      );
      setTimeout(() => startScreenRecording(retryCount + 1), retryDelay);
    } else {
      console.error(
        "Max retry attempts reached. Unable to start screen recording."
      );
    }
  };

  const startScreenRecording = async (retryCount = 0) => {
    startTime = 0;
    endTime = 0;

    try {
      const videoStream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: true,
      });

      const audioStream = await navigator.mediaDevices.getUserMedia({
        audio: true,
      });

      const tracks = [
        ...videoStream.getVideoTracks(),
        ...audioStream.getAudioTracks(),
      ];
      const combinedStream = new MediaStream(tracks);

      combinedStream.getTracks().forEach((track) => {
        track.onended = () => {
          handleExternalStop();
        };
      });

      const mimeType = getSupportedMimeType();
      if (!mimeType) {
        throw new Error("No supported MIME type found for MediaRecorder");
      }

      mediaRecorder = new MediaRecorder(combinedStream, { mimeType });
      mediaRecorder.ondataavailable = (e) => videoChunks.push(e.data);

      mediaRecorder.onstart = () => {
        startTime = +new Date();
        setIsRecording(true);
      };

      mediaRecorder.onstop = async () => {
        try {
          endTime = +new Date();
          await saveRecording();
          setIsRecording(false);
        } catch (error) {
          console.error("Error stopping screen recording:", error);
        }
      };

      mediaRecorder.onerror = (event) => {
        console.error("MediaRecorder error:", event.error);
        handleRecorderError(retryCount);
      };

      mediaRecorder.start();
    } catch (error) {
      console.error("Error starting screen recording:", error);

      const isNotAllowed = error?.name === "NotAllowedError";

      if (retryCount < maxRetries && !isNotAllowed) {
        console.log(`Retrying to start recording... Attempt ${retryCount + 1}`);
        setTimeout(() => startScreenRecording(retryCount + 1), retryDelay);
      } else {
        setIsRecording(false);
        console.error(
          "Max retry attempts reached. Unable to start screen recording."
        );
      }
    }
  };

  const stopScreenRecording = async () => {
    if (!isRecording || !mediaRecorder || mediaRecorder.state === "inactive") {
      console.error("MediaRecorder is not active or not recording");
      return;
    }

    return new Promise<void>((resolve, reject) => {
      mediaRecorder.onstop = async () => {
        try {
          endTime = +new Date();
          await saveRecording();
          setIsRecording(false);
          resolve();
        } catch (error) {
          reject(error);
        }
      };

      mediaRecorder.onerror = (event) => {
        reject(event.error);
      };

      // Stop each track on the stream to ensure the browser indicator is removed
      mediaRecorder.stream.getTracks().forEach((track) => track.stop());
      mediaRecorder.stop();
    });
  };

  const handleExternalStop = async () => {
    if (!isRecording) {
      console.log("Recording is already stopped");
      return;
    }

    setIsBeingSaved(true);
    await stopScreenRecording();
  };

  const saveRecording = async () => {
    let username = "anonymous";
    let appState = {};

    if (window.GlitchReel) {
      if (window.GlitchReel.username) {
        username = window.GlitchReel.username;
      }

      if (window.GlitchReel.state) {
        appState = window.GlitchReel.state;
      }
    }

    const uuid = generateUUID();

    const finalBrowserEvents = browserEvents.map((event) => event);

    try {
      const { browser, os, windowSize, country, basicInfo } =
        await getClientDetails(apiKey);

      finalBrowserEvents.push({
        eventType: "basic",
        timestamp: +new Date(),
        ...basicInfo,
      });

      const timestampUpdatedFinalBrowserEvents = finalBrowserEvents.map(
        (event) => ({
          ...event,
          timestamp: event.timestamp - startTime,
        })
      );

      const browserDataBlob = JSON.stringify(
        replaceSecrets(timestampUpdatedFinalBrowserEvents)
      );

      const buggyBlob = new Blob(videoChunks, { type: "video/webm" });

      const durationInMs = endTime - startTime;

      const videoBlob = await fixWebmDuration(buggyBlob, durationInMs, {
        logger: false,
      });

      // Start both upload operations in parallel
      const [screenResponse, browserResponse] = await Promise.all([
        supabase.storage
          .from("recording-data")
          .upload(`myrecs/screen-recording-${uuid}.webm`, videoBlob, {
            contentType: "video/webm",
          }),
        supabase.storage
          .from("recording-data")
          .upload(`myrecs/browser-recording-${uuid}.json`, browserDataBlob, {
            contentType: "application/json",
          }),
      ]);

      const { data: screenData, error: screenError } = screenResponse;
      const { data: browserData, error: browserError } = browserResponse;

      // Clear the recorded chunks and browser events
      videoChunks = [];
      browserEvents = [];

      await supabase.from("recordings").insert([
        {
          video_file_key: screenData?.fullPath,
          events_file_key: browserData?.fullPath,
          user_id: apiKey,
          browser: browser,
          os,
          window_size: windowSize,
          country,
          duration: Math.round(durationInMs / 1000), // Round off the duration
          user_name: username,
          app_state: replaceSecrets(appState),
        },
      ]);

      setIsBeingSaved(false);
    } catch (error) {
      alert("There was an error saving the recording. Please try again later.");

      setIsBeingSaved(false);

      console.error("Could not get client details: ", error);
      return;
    }
  };

  const startRecording = async () => {
    startScreenRecording();

    const consoleRecorder = browserConsoleRecord.getRecordConsolePlugin();
    const networkRecorder = getRecordNetworkPlugin();

    networkRecorder.observer(
      (e) => {
        const request = e.requests[0] || {};

        browserEvents.push({
          eventType: "network",
          timestamp: +new Date(),
          ...request,
        });
      },
      window,
      {
        initiatorTypes: ["fetch", "xmlhttprequest"],
        recordHeaders: true,
        recordBody: true,
        recordInitialRequests: false,
      }
    );

    consoleRecorder.observer(
      (e) => {
        browserEvents.push({
          eventType: "console",
          timestamp: +new Date(),
          ...e,
        });
      },
      window,
      {}
    );
  };

  useEffect(() => {
    const handleBeforeUnload = (e) => {
      if (isRecording) {
        e.preventDefault();
        e.returnValue =
          "You have a recording in progress. Are you sure you want to leave?";
      }
    };

    // Add the event listener
    window.addEventListener("beforeunload", handleBeforeUnload);

    // Clean up the event listener
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [isRecording]); // Empty dependency array ensures this runs only once when the component mounts

  return (
    <>
      {isBeingSaved && (
        <div
          style={{
            position: "fixed",
            bottom: "30px",
            right: "20px",
            zIndex: 100000000,
            background: "purple",
            color: "white",
            padding: "10px",
            borderRadius: "5px",
            boxShadow: "0 0 10px rgba(0, 0, 0, 0.2)",
            display: "flex",
            alignItems: "center",
          }}
        >
          <img
            src={`data:image/png;base64,${loadingGif}`}
            style={{
              width: "24px",
            }}
          />
        </div>
      )}

      {isRecording && !isBeingSaved && (
        <button
          onClick={() => {
            handleExternalStop();
          }}
          style={{
            position: "fixed",
            bottom: "30px",
            right: "20px",
            zIndex: 1000,
            backgroundColor: "red",
            color: "white",
            padding: "10px",
            border: "none",
            borderRadius: "2px",
            cursor: "pointer",
          }}
        >
          <StopCircle size={24} />
        </button>
      )}

      {isDialogOpen && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backdropFilter: "blur(5px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1,
          }}
        >
          <div
            style={{
              width: "40rem",
              padding: "1rem",
              backgroundColor: "white",
              boxShadow: "0px 0px 10px 0px rgba(0,0,0,0.5)",
              zIndex: 2,
              position: "relative", // Added to position the close icon correctly
            }}
          >
            <div
              style={{
                position: "absolute",
                top: "1rem",
                right: "1rem",
                cursor: "pointer",
                color: "gray",
              }}
            >
              <X size={18} onClick={() => setIsDialogOpen(false)} />
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  marginTop: "2rem",
                  marginBottom: "1rem",
                  fontWeight: "bold",
                }}
              >
                Send over a bug report to the team
              </div>

              <div
                style={{
                  padding: "0 3rem",
                  textAlign: "center",
                  marginBottom: "1.5rem",
                }}
              >
                Press the record button below to start recording your screen,
                show us the bug you're facing and then press the stop button to
                save the recording. We'll take care of the rest.
              </div>

              <button
                style={{
                  padding: "0.5rem 1rem",
                  backgroundColor: "blue",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                  marginBottom: "1rem",
                }}
                onClick={() => {
                  setIsDialogOpen(false);
                  startRecording();
                }}
              >
                Start Recording
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
