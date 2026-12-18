import BckgroundImage from "../components/BckgroundImage/BckgroundImage";
import Navbar from "../components/Navbar/Navbar";
import WarT_10 from "../../public/WarT_10thAnniversary.jpg";

export default function WarThunder() {
  return (
    <>
      <BckgroundImage
        imagebck={{
          src: WarT_10,
          alt: "War Thunder 10th Anniversary",
        }}
        h2txt=""
        opacity={0.5}
      />
      <Navbar />
      <main className="relative z-0 ">
        <div className=" grid place-items-center">
          <h2>dernier trailer</h2>
          <iframe
            width="560"
            height="315"
            src="https://www.youtube.com/watch?v=HQPsvi4cnXY"
            title="trailer War Thunder"
            loading="lazy"
            allowFullScreen
          ></iframe>
        </div>
      </main>
    </>
  );
}
