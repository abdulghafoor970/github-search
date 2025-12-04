// script.js

// Load Axios safely
const axiosScript = document.createElement("script");
axiosScript.src = "https://cdnjs.cloudflare.com/ajax/libs/axios/1.6.7/axios.min.js";
axiosScript.crossOrigin = "anonymous";
axiosScript.onload = () => console.log("Axios loaded");
document.head.appendChild(axiosScript);

const apiBase = "https://api.github.com/users/";
const main = document.getElementById("main");
const inputForm = document.getElementById("userInput");
const inputBox = document.getElementById("inputBox");

// Fetch user data
async function getUser(username) {
    try {
        const response = await axios.get(apiBase + username);
        createUserCard(response.data);
        getRepos(username);
    } catch (err) {
        if (err.response && err.response.status === 404) {
            showError("No profile found with that username.");
        } else {
            showError("Error fetching user profile.");
        }
    }
}

// Fetch repos
async function getRepos(username) {
    try {
        const response = await axios.get(`${apiBase}${username}/repos?sort=created`);
        createRepos(response.data);
    } catch (err) {
        showError("Error fetching repositories.");
    }
}

// Create user card
function createUserCard(user) {
    const name = user.name || user.login;
    const bio = user.bio ? `<p>${user.bio}</p>` : "";

    const html = `
        <div class="card">
            <div>
                <img src="${user.avatar_url}" class="avatar" alt="${name}">
            </div>
            <div class="user-info">
                <h2>${name}</h2>
                ${bio}
                <ul>
                    <li>${user.followers} <strong>Followers</strong></li>
                    <li>${user.following} <strong>Following</strong></li>
                    <li>${user.public_repos} <strong>Repos</strong></li>
                </ul>
                <div id="repos"></div>
            </div>
        </div>
    `;

    main.innerHTML = html;
}

// Display repositories
function createRepos(repos) {
    const repoContainer = document.getElementById("repos");

    repoContainer.innerHTML = ""; // clear previous

    repos.slice(0, 5).forEach(repo => {
        const a = document.createElement("a");
        a.classList.add("repo");
        a.href = repo.html_url;
        a.target = "_blank";
        a.textContent = repo.name;
        repoContainer.appendChild(a);
    });
}

// Show error card
function showError(message) {
    main.innerHTML = `
        <div class="card">
            <h1>${message}</h1>
        </div>
    `;
}

// Listen for form submit
inputForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const username = inputBox.value.trim();
    if (username) {
        getUser(username);
        inputBox.value = "";
    }
});
