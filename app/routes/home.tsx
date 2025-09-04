import type { Route } from "./+types/home";
import { Chart } from "../components/chart";
import { Carousel } from "../components/Carousel";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return (
    <>
      <Carousel />
      <Chart />
    </>
  );
}
