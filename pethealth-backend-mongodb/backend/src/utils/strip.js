/** Remove the internal ownership field before sending an item to the client. */
export const strip = ({ userId, ...rest }) => rest; // eslint-disable-line no-unused-vars
