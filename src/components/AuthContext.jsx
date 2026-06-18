import React from "react";

import { useLocalStorage } from "#/hooks/localStorage";

/**
 * @typedef AuthContextValue
 * @prop {string} email
 * @prop {string} name
 */

/**
 * @type {React.Context<AuthContextValue>}
 */
export const AuthContext = React.createContext();

/**
 * @param {React.PropsWithChildren}
 */
export default function AuthProvider({ children }) {
	const [auth, setAuth] = useLocalStorage("auth");

	return (
		<AuthContext.Provider value={[auth, setAuth]}>
			{children}
		</AuthContext.Provider>
	);
}
