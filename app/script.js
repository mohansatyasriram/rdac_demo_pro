
const config = window.APP_CONFIG || {
    environment: "Development",
    version: "v1.0.0",
    team: "Development Team"
};

// Update environment information
document.getElementById("environmentName").textContent =
    config.environment;

document.getElementById("environmentBadge").textContent =
    config.environment.toUpperCase();

document.getElementById("appVersion").textContent =
    config.version;

document.getElementById("teamName").textContent =
    config.team;

document.getElementById("deploymentEnvironment").textContent =
    config.environment;

document.getElementById("healthEnvironment").textContent =
    config.environment;

document.getElementById("footerEnvironment").textContent =
    config.environment;

// Set environment badge color
const badge = document.getElementById("environmentBadge");

const environmentColors = {
    Development: {
        background: "#dbeafe",
        color: "#1d4ed8"
    },
    Testing: {
        background: "#fef3c7",
        color: "#92400e"
    },
    Production: {
        background: "#dcfce7",
        color: "#166534"
    }
};

const colors = environmentColors[config.environment] ||
    environmentColors.Development;

badge.style.backgroundColor = colors.background;
badge.style.color = colors.color;

console.log("Company Dashboard loaded");
console.log("Environment:", config.environment);
console.log("Version:", config.version);
