function getDisplayName(user) {
    if (!user || typeof user.name !== "string") {
        return "";
    }

    return user.name.trim();
}

module.exports = { getDisplayName };
