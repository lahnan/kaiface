import Image from "next/image";
import Navheader from "./components/Navheader";
import Camera from "./components/Camera";
import Footers from "./components/Footers";

export default function Home() {
  return (
    <main className="bg-slate-800 min-h-screen py-8">
      <div className="max-w-2xl mx-auto space-y-8 px-4">
        <Navheader/>
        <Camera/>
        <Footers />
      </div>
    </main>
  );
}
