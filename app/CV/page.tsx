import CVEntry from "../components/CVEntry";
import Navbar from "../components/Navbar/Navbar";

export default function CV() {
  return (
    <div>
      <Navbar />
      <div>
        <h1>My CV</h1>
        <CVEntry title="JF" employer="NONE" date="21/10/2026" />
      </div>
    </div>
  );
}
