import React from "react";

export default function Login() {
	return (
		<form className="max-w-3xl w-full mx-auto flex flex-col gap-6">
			<label className="flex flex-col gap-2">
				Email
				<input
					type="text"
					name="email"
					className="px-3 py-2 border border-black rounded-sm"
				/>
			</label>
			<label className="flex flex-col gap-2">
				Password
				<input
					type="password"
					name="password"
					autoComplete="current-password"
					className="px-3 py-2 border border-black rounded-sm"
				/>
			</label>
			<button
				type="submit"
				className="px-3 py-2 bg-black text-white rounded-sm"
			>
				Log in
			</button>
		</form>
	);
}
