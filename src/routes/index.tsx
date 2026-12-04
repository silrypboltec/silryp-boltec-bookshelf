import { createFileRoute } from "@tanstack/react-router";
import { Bookshelf } from "@/components/bookshelf";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <main>
      <Bookshelf />
    </main>
  );
}
