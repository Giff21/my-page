import BckgroundImage from "../components/BckgroundImage/BckgroundImage";
import Navbar from "../components/Navbar/Navbar";
import WarT_10 from "../../public/WarT_10thAnniversary.jpg";

export default function WarThunder() {
  return (
    <>
      <head>
        <title>War Thunder</title>
      </head>
      <main className="flex flex-1 w-full max-w flex-col items-center justify-between bg-white dark:bg-black sm:items-start">
        <div>
          <Navbar />
          <BckgroundImage
            src="/WarT_10thAnniversary.jpg"
            alt="War Thunder 10th Anniversary"
            h2txt="War Thunder game page"
          />
          <p> not here</p>
        </div>
      </main>
    </>
  );
}
