import Image from "next/image";

export default function Home() {
  return (
   <main>
    <div className="bg-[url('/citybg.jpg')] h-[80vh] w-full">

    </div>
    <div className="pt-10">
      <p className="text-center text-3xl text-blue-800 font-extrabold">EXPLORE COURSE</p>
    </div>
    <div className="grid grid-cols-3 gap-3 px-6">
      <Image
      src={"/APP.png"}
      width={400}
      height={400}
      alt="app"
      />
        <Image
      src={"/AI.png"}
      width={400}
      height={400}
      alt="app"
      />
        <Image
      src={"/DATA.png"}
      width={400}
      height={400}
      alt="app"
      />
        <Image
      src={"/WEB.png"}
      width={400}
      height={400}
      alt="app"
      />
        <Image
      src={"/UX.png"}
      width={400}
      height={400}
      alt="app"
      />
    </div>
   </main>
  );
}
