import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center flex-col justify-center bg-zinc-50 font-sans dark:bg-black">
     <h1 className="text-3xl">AEMI LANDING</h1>
     <Image src='/port.svg' width={500} height={500} alt='asd' />

     <h2>loading...</h2>
    </div>
  );
}
