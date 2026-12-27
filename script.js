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
/* MEMBERS SECTION */

#members {
    padding: 80px 20px;
    text-align: center;
    background: #fffafd;
}

#members h2 {
    color: #b47b91;
    font-family: Georgia, serif;
    font-size: 35px;
    letter-spacing: 4px;
}

#members > p {
    color: #8d7c83;
    margin-bottom: 40px;
}

#member-list {
    display: grid;
    grid-template-columns: repeat(
        auto-fit,
        minmax(220px, 1fr)
    );
    gap: 25px;
    max-width: 1000px;
    margin: auto;
}

.member-card {
    background: white;
    padding: 30px 20px;
    border: 1px solid #f0dce5;
    border-radius: 12px;
    box-shadow: 0 5px 20px #e8cbd533;
}

.member-card h3 {
    color: #a66f86;
    font-family: Georgia, serif;
}

.member-card p {
    color: #887780;
}

.member-card span {
    display: inline-block;
    background: #f7e6ed;
    color: #a66f86;
    padding: 7px 18px;
    border-radius: 20px;
    font-size: 12px;
}
