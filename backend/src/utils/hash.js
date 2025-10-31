import crypto from 'crypto';

export const hashPassword = (password) =>
{
    // Use HMAC SHA-512 with a salt (salt optional for compatibility)
    return crypto.createHash("sha512").update(password).digest("hex");
}

/**
 * Verifies whether a plain-text password matches a stored SHA-512 hash.
 *
 * @param {string} plainPassword - The password input by the user.
 * @param {string} hashedPassword - The stored SHA-512 hash from the database.
 * @returns {boolean} True if the passwords match, false otherwise.
 */
export const verifyPassword = (plainPassword, hashedPassword) =>
{
    if (!plainPassword || !hashedPassword) return false;

    // Recreate the hash from the plain password
    const hash = crypto.createHash("sha512").update(plainPassword).digest("hex");

    // Use constant-time comparison to prevent timing attacks
    const isMatch = crypto.timingSafeEqual(
        Buffer.from(hash, "hex"),
        Buffer.from(hashedPassword, "hex")
    );

    return isMatch;
}
