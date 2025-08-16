const blacklistToken = []
module.exports = {
    add: (token) => blacklistToken.push(token),
    isBlacklist: (token) => blacklistToken.includes(token)
}