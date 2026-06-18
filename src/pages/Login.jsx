import React from "react";
import * as ReactRouter from "react-router";

import { AuthContext } from "#/components/AuthContext";

const users = [
	{ name: "John", email: "john@example.com", password: "1234" },
	{ name: "Jane", email: "jane@example.com", password: "2345" },
];

function invalid() {
	globalThis.window.alert("Invalid credentials");
}

export default function Login() {
	const [, setAuth] = React.useContext(AuthContext);
	const navigate = ReactRouter.useNavigate();

	return (
		<form
			className="max-w-xl w-full mx-auto flex flex-col gap-6"
			onSubmit={(e) => {
				e.preventDefault();

				const form = new FormData(e.target);
				const data = Object.fromEntries(form);

				if (!data.email || !data.password) {
					invalid();
					return;
				}

				const user = users.find(({ email }) => email === data.email);

				if (!user || user.password !== data.password) {
					invalid();
					return;
				}

				setAuth({
					name: user.name,
					email: user.email,
				});

				navigate("/");
			}}
		>
			<label className="flex flex-col gap-2">
				Email
				<input
					type="text"
					name="email"
					required
					className="px-3 py-2 border border-black rounded-sm"
				/>
			</label>
			<label className="flex flex-col gap-2">
				Password
				<input
					type="password"
					name="password"
					autoComplete="current-password"
					required
					className="px-3 py-2 border border-black rounded-sm"
				/>
			</label>
			<button
				type="submit"
				className="px-3 py-2 bg-black text-white rounded-sm cursor-pointer"
			>
				Log in
			</button>
		</form>
	);
}
