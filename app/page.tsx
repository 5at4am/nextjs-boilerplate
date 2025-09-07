import Hello from "./components/hello";

export default function Home() {
  console.log("this is server");

  return (
    <>
      <div>
        <Hello />
        <h1 className="text-secondary">hello world</h1>
      </div>
    </>
  );
}
