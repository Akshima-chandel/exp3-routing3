import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import SimpleRouting from "./exp3-simple-routing/src/App";
import MultiPageRouting from "./exp3-multi-page-routing/src/App";
import LinkNavigation from "./exp3-link-navigation/src/App";

export default function App() {
  return (
    <BrowserRouter>
      <h1>Unit-3: Implementing Routing in SPA</h1>

      <nav>
        <Link to="/simple">Experiment-1</Link> |{" "}
        <Link to="/multi">Experiment-3</Link> |{" "}
        <Link to="/link">Experiment-2</Link>
      </nav>

      <Routes>
        <Route path="/simple" element={<SimpleRouting />} />
        <Route path="/multi/*" element={<MultiPageRouting />} />
        <Route path="/link" element={<LinkNavigation />} />
      </Routes>
    </BrowserRouter>
  );
}
