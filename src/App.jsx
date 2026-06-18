import { Outlet } from "react-router";

import AuthProvider from "#/components/AuthContext";

// oxlint-disable-next-line no-unassigned-import
import "#/style.css";

export default function Layout() {
	return (
		<AuthProvider>
			<main className="min-h-screen flex flex-col justify-center">
				<Outlet />
			</main>
		</AuthProvider>
	);
}
