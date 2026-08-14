// Resolves Issue #1 - String Parser Module

export function parseTokens(str) {
    return str.match(/[a-zA-Z0-9]+/g) ?? [];
}