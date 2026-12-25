import { Component, type ReactNode, type ErrorInfo } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = { hasError: false, errorMessage: "" };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, errorMessage: error.message };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("ErrorBoundary caught:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: "40px", textAlign: "center", color: "#eef2ee", background: "#080c0b", minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <h2 style={{ color: "#ffb3a6", marginBottom: "12px" }}>Ошибка загрузки сайта</h2>
          <p style={{ marginBottom: "20px", maxWidth: "500px" }}>{this.state.errorMessage || "Произошла неизвестная ошибка."}</p>
          <button onClick={() => { this.setState({ hasError: false, errorMessage: "" }); window.location.reload(); }} className="btn btn--primary" type="button"><span>Перезагрузить страницу</span></button>
        </div>
      );
    }
    return this.props.children;
  }
}
