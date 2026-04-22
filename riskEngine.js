function calculateRisk(user) {
    let risk = 0;

    if (user.location !== "India") risk += 50;

    if (user.loginTime < 6 || user.loginTime > 22) risk += 20;

    if (user.device === "unknown") risk += 30;

    if (user.failedAttempts > 3) risk += 25;

    return risk;
}

function getDecision(risk) {
    if (risk < 30) return "ALLOW";
    if (risk < 70) return "OTP";
    return "BLOCK";
}

module.exports = { calculateRisk, getDecision };