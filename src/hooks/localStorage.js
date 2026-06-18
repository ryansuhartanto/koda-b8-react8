import React from "react";

/**
 * @param {string} key
 * @param {*} [initial]
 */
export function useLocalStorage(key, initial) {
	const [data, setData] = React.useState(() => {
		try {
			const item = globalThis.window?.localStorage.getItem(key);
			return item ? JSON.parse(item) : initial;
		} catch {
			return initial;
		}
	});

	React.useEffect(() => {
		localStorage.setItem(key, JSON.stringify(data));
	}, [key, data]);

	return [data, setData];
}
