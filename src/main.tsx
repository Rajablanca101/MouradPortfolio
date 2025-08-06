import ReactDOM from "react-dom/client";
import App from "./App";
import "./App.css";

declare var document: Document;

const rootElement = (document as any).getElementById("root");
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(<App />);
}
