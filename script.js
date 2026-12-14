
// WORLD TAEKWONDO DEMO WEBSITE
// Connected to index.html

document.addEventListener("DOMContentLoaded", () => {

  // MOBILE NAVIGATION
  const menuToggle = document.getElementById("menu-toggle");
  const navigation = document.getElementById("navigation");

  menuToggle.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });

  navigation.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    });
  });

  // SAMPLE NEWS
  const news = [
    {
      category: "INTERNATIONAL",
      title: "The Global Taekwondo Community",
      description: "Discover the values, sporting spirit and global reach of Taekwondo.",
      image: "https://images.unsplash.com/photo-1555597673-b21d5c935865?w=700"
    },
    {
      category: "ETHIOPIA",
      title: "Developing Ethiopian Taekwondo",
      description: "A demonstration of national sporting development and athlete opportunities.",
      image: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=700"
    },
    {
      category: "CHAMPIONSHIPS",
      title: "The Spirit of Competition",
      description: "Celebrating discipline, teamwork and sporting excellence.",
      image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=700"
    }
  ];

  const newsList = document.getElementById("news-list");

  newsList.innerHTML = news.map(item => `
    <article class="news-card">
      <img src="${item.image}" alt="${item.category}" loading="lazy">
      <div class="news-content">
        <small>${item.category}</small>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
      </div>
    </article>
  `).join("");

  // SAMPLE EVENTS
  const events = [
    {
      date: "2027",
      title: "International Taekwondo Championship",
      location: "International – Demo Event"
    },
    {
      date: "2027",
      title: "Ethiopian National Taekwondo Championship",
      location: "Ethiopia – Demo Event"
    },
    {
      date: "2027",
      title: "Junior Taekwondo Tournament",
      location: "International – Demo Event"
    },
    {
      date: "2027",
      title: "Ethiopian Taekwondo Development Event",
      location: "Ethiopia – Demo Event"
    }
  ];

  const eventsList = document.getElementById("events-list");

  eventsList.innerHTML = events.map(event => `
    <article class="event-card">
      <div class="event-date">${event.date}</div>
      <div>
        <h3>${event.title}</h3>
        <p>${event.location}</p>
      </div>
    </article>
  `).join("");

  // SAMPLE ATHLETES
  // All profiles are fictional demonstration profiles.
  const athletes = [
    {
      name: "Demo Athlete 01",
      country: "International",
      category: "Male athlete"
    },
    {
      name: "Demo Athlete 02",
      country: "Ethiopia 🇪🇹",
      category: "Female athlete"
    },
    {
      name: "Demo Athlete 03",
      country: "International",
      category: "Junior athlete"
    }
  ];

  const athleteList = document.getElementById("athlete-list");

  athleteList.innerHTML = athletes.map((athlete, index) => `
    <article class="athlete-card">
      <div class="athlete-avatar">🥋</div>
      <h3>${athlete.name}</h3>
      <p>${athlete.country}</p>
      <p>${athlete.category}</p>
    </article>
  `).join("");

  // DEMO RANKING DATA
  const rankings = {
    world: [
      { rank: 1, name: "Demo Athlete 01", country: "Country A", points: 850 },
      { rank: 2, name: "Demo Athlete 02", country: "Country B", points: 790 },
      { rank: 3, name: "Demo Athlete 03", country: "Country C", points: 720 }
    ],

    ethiopia: [
      { rank: 1, name: "Demo Athlete 04", country: "Ethiopia 🇪🇹", points: 500 },
      { rank: 2, name: "Demo Athlete 05", country: "Ethiopia 🇪🇹", points: 450 },
      { rank: 3, name: "Demo Athlete 06", country: "Ethiopia 🇪🇹", points: 390 }
    ]
  };

  const rankingList = document.getElementById("ranking-list");
  const filterButtons = document.querySelectorAll(".filter-btn");

  function displayRankings(type) {

    rankingList.innerHTML = rankings[type].map(item => `
      <tr>
        <td>${item.rank}</td>
        <td>${item.name}</td>
        <td>${item.country}</td>
        <td>${item.points}</td>
      </tr>
    `).join("");

    filterButtons.forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.ranking === type
      );
    });
  }

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      displayRankings(button.dataset.ranking);
    });
  });

  // INITIAL RANKING
  displayRankings("world");

  console.log("World Taekwondo demo website loaded successfully.");

});
