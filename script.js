// LYM49 OFFICIAL WEBSITE

const members = [
    {
        name: "Member Example 01",
        generation: "Generation 1",
        status: "Active"
    },
    {
        name: "Member Example 02",
        generation: "Generation 1",
        status: "Hiatus"
    }
];

const announcements = [
    {
        title: "Welcome to LYM49",
        category: "Official News",
        date: "27 December 2026",
        description: "Welcome to the official website of LYM49!"
    }
];

// DISPLAY MEMBERS
const memberList = document.getElementById("member-list");

if (memberList) {
    memberList.innerHTML = members.map(member => `
        <div class="member-card">
            <h3>${member.name}</h3>
            <p>${member.generation}</p>
            <span>${member.status}</span>
        </div>
    `).join("");
}

// DISPLAY ANNOUNCEMENTS
const announcementList =
    document.getElementById("announcement-list");

if (announcementList) {
    announcementList.innerHTML = announcements.map(news => `
        <div class="news-card">
            <h3>${news.title}</h3>
            <p>${news.category}</p>
            <small>${news.date}</small>
            <p>${news.description}</p>
        </div>
    `).join("");
}

console.log("LYM49 Website Loaded Successfully!");

