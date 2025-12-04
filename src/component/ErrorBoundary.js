// components/ErrorBoundary.js
import React from "react";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          id="notfound"
          className="bg-gradient-to-r from-primaryBackground from-10% to-primaryBackground90"
        >
          <div className="notfound">
            <div class="notfound-404">
              <h1>404</h1>
            </div>
            <h2>We are sorry, Please Click Below!</h2>

            {/* Option 1: Force reload */}
            <button
              onClick={this.handleReload}
              className="btn redgradient rounded-full hover:scale-105 text-xl mr-2"
            >
              <i className="ri-loop-left-fill mr-2 px-2"></i> Reload App
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
