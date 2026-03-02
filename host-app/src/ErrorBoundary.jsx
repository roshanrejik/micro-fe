import React from 'react';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true };
    }

    componentDidCatch(error, errorInfo) {
        console.error("Remote MFE failed to load:", error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            // You can render any custom fallback UI
            return (
                <div style={{ padding: '10px', border: '1px solid red', color: 'red' }}>
                    Remote component is currently unavailable.
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
