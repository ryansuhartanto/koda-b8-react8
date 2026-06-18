import { Outlet } from "react-router";

// oxlint-disable-next-line no-unassigned-import
import "#/style.css";

export default function Layout() {
	return (
		<main className="min-h-screen flex flex-col justify-center">
			<Outlet />
		</main>
	);
}
