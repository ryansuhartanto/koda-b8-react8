import React from "react";
import * as ReactRouter from "react-router";

import { AuthContext } from "#/components/AuthContext";

export default function Page() {
	const [auth, setAuth] = React.useContext(AuthContext);

	return (
		<div className="max-w-xl w-full mx-auto flex flex-col gap-6 justify-center">
			<span className="font-bold text-4xl">
				Selamat datang{auth && `, ${auth.name}`}!
			</span>
			{!auth ? (
				<ReactRouter.Link
					to="/login"
					className="px-3 py-2 bg-black text-white rounded-sm text-center"
				>
					Log in
				</ReactRouter.Link>
			) : (
				<button
					type="button"
					className="px-3 py-2 bg-black text-white rounded-sm text-center"
					onClick={() => {
						setAuth();
					}}
				>
					Log out
				</button>
			)}
		</div>
	);
}
