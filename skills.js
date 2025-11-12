function calculateNumberSkillPoints(level, intelligence) {
    if (level < 1 || intelligence < 1) {
        throw new Error("Level and intelligence must be at least 1.");
    }
    const basePoints = level * 2;
    const intelligenceBonus = Math.floor(intelligence / 5);
    return basePoints + intelligenceBonus;
}

module.exports = {
    calculateNumberSkillPoints
};  