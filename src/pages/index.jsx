import React from "react";

import { AuthContext } from "#/components/AuthContext";

export default function Page() {
	const [auth] = React.useContext(AuthContext);

	return (
		<div className="flex justify-center font-bold text-4xl">
			Selamat datang{auth && `, ${auth.name}`}!
		</div>
	);
}
