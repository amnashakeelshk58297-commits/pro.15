import Image from "next/image";

export default function Home() {
  return (
    <div style={{ textAlign: "center", padding: "40px" }}>
      <h1>Welcome to FitLife 💪</h1>
      <p>Transform your body & mind</p>

      <Image src="/gym.jpg" alt="gym" width={400} height={250} />

      <h2 style={{ marginTop: "20px" }}>Why Join Us?</h2>
      <p>✔ Expert Trainers</p>
      <p>✔ Modern Equipment</p>
    </div>
  );
}