import { Stars } from "./components/Stars";

export function App() {
  return (
    <div>
      <Stars count={1} />
      <Stars count={2} />
      <Stars count={3} />
      <Stars count={4} />
      <Stars count={5} />
      <Stars count={0} />
      <Stars count={-4} />
    </div>
  );
}