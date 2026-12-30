import { Component, Suspense } from "react";

let webGLSupport;
const hasWebGL = () => {
  if (webGLSupport === undefined) {
    const context = document.createElement("canvas").getContext("webgl2");
    webGLSupport = Boolean(context);
    context?.getExtension("WEBGL_lose_context")?.loseContext();
  }
  return webGLSupport;
};

export class ErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    console.error("3D scene failed to load:", error);
    this.props.onError?.(error);
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

// Keeps a 3D scene's loading, crashes and missing WebGL support inside its own
// box, so the rest of the page always renders.
const SceneBoundary = ({ fallback, children }) => {
  if (!hasWebGL()) return fallback;

  return (
    <ErrorBoundary fallback={fallback}>
      <Suspense fallback={fallback}>{children}</Suspense>
    </ErrorBoundary>
  );
};

export default SceneBoundary;
