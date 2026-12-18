import CVEntry from "../components/CVEntry";
import Navbar from "../components/Navbar/Navbar";

export default function CV() {
  return (
    <div>
      <Navbar />
      <div>
        <h1>My CV</h1>
        <CVEntry title="JF" employer="NONE" />
      </div>
    </div>
  );
}
