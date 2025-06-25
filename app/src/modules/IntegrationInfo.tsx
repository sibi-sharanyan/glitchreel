import { useMainStore } from '@/store';
import React from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { materialDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { useAuth } from './AuthProvider';

const isLocalhost = window.location.hostname === 'localhost';

const scriptUrl = isLocalhost ? 'http://127.0.0.1:5500/dist/bundle.js' : "https://cdn.glitchreel.dev/bundle.js";

const IntegrationInfo: React.FC = () => {
  const { user } = useAuth();

  if (!user) {
    return <div>Loading...</div>;
  }

  const apiKey = user.id;

  // HTML tracking code snippet
  const htmlCodeSnippet = `<script id="glitch-reel-script" 
src="${scriptUrl}" crossorigin="anonymous" 
glitch-reel-api-key="${apiKey}">
</script>`;
  // Example HTML placement in React app
  const exampleHtmlPlacement = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <link rel="icon" type="image/png" href="/favicon.ico" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Crypto Dashboard</title>
</head>
<body>
  ${htmlCodeSnippet}
  <div id="root"></div>
  <script type="module" src="/src/main.tsx"></script>
</body>
</html>`;
  // JavaScript snippet for starting recording without arguments
  const startRecordingButtonNoArgs = `const StartRecordingButton: React.FC = () => {
  const startRecording = () => {
    window.GlitchReel.start();
  };

  return (
    <button onClick={startRecording}>
      Start Recording
    </button>
  );
};`;
  // JavaScript snippet for starting recording with arguments
  const startRecordingButtonWithArgs = `const StartRecordingButton: React.FC = () => {
  const { user } = useSelector((state) => state.user);

  const startRecording = () => {
    window.GlitchReel.start(user?.email, { foo: "bar" });
  };

  return (
    <button onClick={startRecording}>
      Start Recording
    </button>
  );
};`;
  // TypeScript declaration snippet
  const tsDeclarationSnippet = `declare global {
  interface Window {
    GlitchReel: {
      start: (username?: string, state?: Record<string, string>) => void;
    }
  }
}`;

  return (
    <div className="p-5 bg-gray-50 space-y-6">
      <div>
        <h2 className="text-lg font-semibold">1. Integration with GlitchReel</h2>
        <p>Quickly integrate GlitchReel by placing the following tracking code as the first element inside the &lt;body&gt; tag of your index.html file, applicable for frameworks like React, Vue, or Angular.</p>
        <SyntaxHighlighter language="html" style={materialDark} wrapLines={true} wrapLongLines={true}>
          {htmlCodeSnippet}
        </SyntaxHighlighter>
        <p>Here’s an example of how to place it in a React application:</p>
        <SyntaxHighlighter language="html" style={materialDark}>
          {exampleHtmlPlacement}
        </SyntaxHighlighter>
      </div>
      <div>
        <h2 className="text-lg font-semibold">2. Start Recording</h2>
        <p>Prompt the user to start recording the bug by calling <span style={{ backgroundColor: '#2D2D2D', color: '#F8F8F2', padding: '2px 4px', borderRadius: '3px' }}>window.GlitchReel.start()</span>:</p>
        <SyntaxHighlighter language="javascript" style={materialDark}>
          {startRecordingButtonNoArgs}
        </SyntaxHighlighter>
      </div>
      <div>
        <h2 className="text-lg font-semibold">3. Start Recording with User Information</h2>
        <p>You can also pass in the username and app state as optional arguments to the <span style={{ backgroundColor: '#2D2D2D', color: '#F8F8F2', padding: '2px 4px', borderRadius: '3px' }}>start()</span> function:</p>
        <SyntaxHighlighter language="javascript" style={materialDark}>
          {startRecordingButtonWithArgs}
        </SyntaxHighlighter>
      </div>
      <div>
        <h2 className="text-lg font-semibold">4. TypeScript Configuration</h2>
        <p>Avoid TypeScript errors by declaring GlitchReel properties on the window object:</p>
        <SyntaxHighlighter language="typescript" style={materialDark}>
          {tsDeclarationSnippet}
        </SyntaxHighlighter>
      </div>
    </div>
  );
};

export default IntegrationInfo;