import ReactDOM from "react-dom/client";
import App from "./App.tsx";

class MyWidget extends HTMLElement {
  connectedCallback() {
    const rootEl = document.createElement("div");
    const shadowRoot = this.attachShadow({ mode: "open" });
    shadowRoot.appendChild(rootEl);

    // rootEl.style.position = "fixed"; // Keep 'fixed' to position relative to the viewport
    // rootEl.style.bottom = "30px"; // Position from the bottom of the viewport
    // rootEl.style.right = "20px"; // Position from the right of the viewport
    // rootEl.style.zIndex = "1000"; // Ensure the widget stays on top of other content

    const root = ReactDOM.createRoot(rootEl);
    root.render(
      <App />
    );
  }
}

// Define the new element
if (!customElements.get("my-widget")) {
  customElements.define("my-widget", MyWidget);
}

// Append the custom element to the body or wherever it's needed
document.body.appendChild(document.createElement("my-widget"));
