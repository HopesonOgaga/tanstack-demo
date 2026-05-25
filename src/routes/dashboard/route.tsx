import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/dashboard")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <main>
      <p>sidebar</p>
      <section>
        <Outlet></Outlet>
      </section>
    </main>
  );
}
