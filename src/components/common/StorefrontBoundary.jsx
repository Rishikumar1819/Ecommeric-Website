import { Component } from "react";
import Button from "./Button";

export default class StorefrontBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return (
        <main className="page-shell">
          <div className="sz-empty-state">
            <h1>This page could not load</h1>
            <p>An unexpected display error occurred. Reload to try again.</p>
            <Button onClick={() => window.location.reload()}>Reload page</Button>
          </div>
        </main>
      );
    }
    return this.props.children;
  }
}
