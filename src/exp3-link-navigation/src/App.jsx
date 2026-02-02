import { Link } from "react-router-dom";

export default function LinkNavigation() {
  return (
    <div>
      <h2>Experiment-2: Navigation Using Link Component</h2>

      {/* Navigation Bar */}
      <nav
        style={{
          backgroundColor: "#333",
          padding: "10px",
          marginBottom: "20px",
        }}
      >
        <Link
          to="/simple"
          style={{ color: "white", marginRight: "15px", textDecoration: "none" }}
        >
          Simple Routing
        </Link>

        <Link
          to="/multi"
          style={{ color: "white", marginRight: "15px", textDecoration: "none" }}
        >
          Multi Page Routing
        </Link>

        <Link
          to="/link"
          style={{ color: "white", textDecoration: "none" }}
        >
          Link Navigation
        </Link>
      </nav>

      {/* Content */}
      <p>
        This navigation bar is created using the React Router <b>Link</b>{" "}
        component to enable smooth navigation without page reload.
      </p>
    </div>
  );
}
