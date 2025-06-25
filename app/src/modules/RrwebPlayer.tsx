import { getReplayAlertPlugin } from "@/utils/console-replay-custom";
import React, { useEffect, useRef } from "react";
import { getReplayConsolePlugin } from "rrweb";
import Player from "rrweb-player";
import "rrweb-player/dist/style.css"; // Import rrweb-player styles

// Adjust the type based on your actual event structure
const RRWebPlayer = ({ events }: { events: any[] }) => {
  const playerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Ensure the ref's current element is empty before initializing a new Player
    const initializePlayer = () => {
      if (playerRef.current) {
        playerRef.current.innerHTML = "";

        const player = new Player({
          target: playerRef.current, // DOM element to mount the player
          props: {
            events,
            autoPlay: true, // Changed to autoPlay for clarity, adjust as needed
            showController: true, // Assuming you want to show the controller, adjust as needed
            plugins: [
              getReplayAlertPlugin({ level: ["info", "log", "warn", "error"] }),
            ],
          },
        });

        // Optional: Keep a reference to the player if needed for future use
        playerRef.current.playerInstance = player;
      }
    };

    initializePlayer();

    return () => {
      if (playerRef.current) {
        playerRef.current.innerHTML = "";
        // Additional cleanup if necessary
      }
    };
  }, [events]); // Dependency array to re-run the effect when `events` changes

  return <div ref={playerRef} />;
};

export default RRWebPlayer;
