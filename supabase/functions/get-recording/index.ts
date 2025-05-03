import { handleCORS, supabase } from "../_shared/index.ts";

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

Deno.serve(handleCORS(async (req) => {
  const requestData = await req.json();
  const { recordingId } = requestData;

  const { data } = await supabase
    .from("recordings")
    .select("*")
    .eq("id", recordingId)
    .single();

  if (!data) {
    return new Response("Recording not found", { status: 404 });
  }

  // Prepare keys for storage access
  const videoFileKey = data.video_file_key.split("/").slice(1).join("/");
  const eventsFileKey = data.events_file_key.split("/").slice(1).join("/");

  // Make storage requests in parallel
  const [video, browserEventsBlob] = await Promise.all([
    supabase.storage
      .from("recording-data")
      .getPublicUrl(videoFileKey),
    supabase.storage
      .from("recording-data")
      .download(eventsFileKey),
  ]);

  // Extract public URL for video and convert Blob to string for browser events
  const eventsString = await convertBlobToString(browserEventsBlob.data);

  return new Response(
    JSON.stringify({
      videoUrl: video.data.publicUrl,
      browserEvents: JSON.parse(eventsString),
      appState: data.app_state,
      basicInfo: {
        "Browser": data.browser,
        "OS": data.os,
        "Country": data.country,
        "Window Size": data.window_size,
      },
    }),
    { headers: { "Content-Type": "application/json" } },
  );
}));
