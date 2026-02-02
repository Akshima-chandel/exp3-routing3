import { Routes, Route, Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <h3>Home Page</h3>
      <Link to="about">Go to About</Link><br />
      <Link to="contact">Go to Contact</Link>
    </div>
  );
}

function About() {
  return <h3>About Page</h3>;
}

function Contact() {
  return <h3>Contact Page</h3>;
}

export default function MultiPageRouting() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="about" element={<About />} />
      <Route path="contact" element={<Contact />} />
    </Routes>
  );
}
