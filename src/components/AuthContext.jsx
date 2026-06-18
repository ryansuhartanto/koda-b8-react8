import React from "react";

/**
 * @typedef AuthContextValue
 * @prop {string} email
 * @prop {string} name
 */

/**
 * @type {React.Context<AuthContextValue>}
 */
const AuthContext = React.createContext();

export default AuthContext;
