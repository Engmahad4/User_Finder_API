


const usersContainer = document.getElementById("usersContainer");
const loading = document.getElementById("loading");
const error = document.getElementById("error");
const searchInput = document.getElementById("searchInput");

const totalUsers = document.getElementById("totalUsers");
const totalCompanies = document.getElementById("totalCompanies");
const totalLocations = document.getElementById("totalLocations");

const API_URL = "https://jsonplaceholder.typicode.com/users";

let allUsers = [];

// Fetch API Data
async function getUsers() {
    try {
        loading.textContent = "Loading users...";

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to fetch users");
        }

        const users = await response.json();

        allUsers = users;

        // Update statistics
        totalUsers.textContent = users.length;

        totalCompanies.textContent =
            new Set(users.map(user => user.company.name)).size;

        totalLocations.textContent =
            new Set(users.map(user => user.address.city)).size;

        displayUsers(users);

    } catch (err) {
        error.textContent = err.message;
    } finally {
        loading.style.display = "none";
    }
}

// Display Users
function displayUsers(users) {

    usersContainer.innerHTML = "";

    if (users.length === 0) {
        usersContainer.innerHTML =
            `<p class="empty">No users found!</p>`;
        return;
    }

    users.forEach(user => {

        const initials = user.name
            .split(" ")
            .map(word => word[0])
            .slice(0, 2)
            .join("")
            .toUpperCase();

        const card = document.createElement("div");

        card.className = "user-card";

        card.innerHTML = `
            <div class="user-top">

                <div class="avatar">
                    ${initials}
                </div>

                <div class="user-info">
                    <h3>${user.name}</h3>
                    <p>@${user.username}</p>
                </div>

            </div>

            <div class="user-details">

                <div class="detail">
                    <strong>Email</strong>
                    <span>${user.email}</span>
                </div>

                <div class="detail">
                    <strong>Phone</strong>
                    <span>${user.phone}</span>
                </div>

                <div class="detail">
                    <strong>Website</strong>
                    <span>${user.website}</span>
                </div>

                <div class="detail">
                    <strong>Address</strong>
                    <span>${user.address.street}, ${user.address.city}</span>
                </div>

                <div class="company">
                    <strong>Company</strong>
                    ${user.company.name}
                </div>

            </div>
        `;

        usersContainer.appendChild(card);
    });
}

// Search Users
searchInput.addEventListener("input", () => {

    const searchValue = searchInput.value.toLowerCase();

    const filteredUsers = allUsers.filter(user => {

        return (
            user.name.toLowerCase().includes(searchValue) ||
            user.email.toLowerCase().includes(searchValue) ||
            user.username.toLowerCase().includes(searchValue) ||
            user.company.name.toLowerCase().includes(searchValue)
        );

    });

    displayUsers(filteredUsers);
});

// Start Application
getUsers();



fetch("https://jsonplaceholder.typicode.com/posts")
    .then(response => response.json())
    .then(data => {
        console.log(data);
    })
    .catch(error => {
        console.log("Error:", error);
    });

fetch('https://jsonplaceholder.typicode.com/posts', {
  method: 'POST',
  body: JSON.stringify({
    title: 'test data',
    body: 'hello test info',
    userId: 100,
  }),
  headers: {
    'Content-type': 'application/json; charset=UTF-8',
  },
})
  .then(response => response.json())
  .then(json => console.log(json))