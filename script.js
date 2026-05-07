const imageFor = {
  kyoto: {
    src: "https://photos.smugmug.com/Kyoto/Honeymoon-in-Kyoto/i-LdmsJPZ/0/26b66d84/L/shutterstock_626644001-L.jpg",
    alt: "Fushimi Inari Taisha torii gates in Kyoto"
  },
  hiroshima: {
    src: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/22/d2/cd/cd/caption.jpg?w=1200&h=-1&s=1",
    alt: "Itsukushima Shrine on Miyajima Island"
  },
  arashiyama: {
    src: "https://photos.smugmug.com/i-hFcX6RC/0/1c58ee68/L/famous-bamboo-grove-arashiyama-L.jpg",
    alt: "Arashiyama Bamboo Grove"
  },
  amanohashidate: {
    src: "https://donnykimball.com/wp-content/uploads/2023/08/The-Sandbar-of-Kyotos-Amanohashidate-e1691812653392.jpg",
    alt: "Amanohashidate sandbar in Kyoto Prefecture"
  },
  tokyo: {
    src: "https://commons.wikimedia.org/wiki/Special:FilePath/Shibuya_Crossing.jpg?width=1400",
    alt: "Shibuya Crossing in Tokyo"
  },
  teamlab: {
    src: "https://res.klook.com/image/upload/w_750,h_469,c_fill,q_85/w_80,x_15,y_15,g_south_west,l_Klook_water_br_trans_yhcmh3/activities/gevr3bbvg613i008ix7v.jpg",
    alt: "TeamLab Planets immersive art installation in Tokyo"
  },
  fuji: {
    src: "https://commons.wikimedia.org/wiki/Special:FilePath/Fuji_Kawaguchi_457.JPG?width=1400",
    alt: "Mount Fuji above Lake Kawaguchi"
  },
  seoul: {
    src: "https://utwadmin.b-cdn.net/blog-posts/40e7269e-6025-4ae8-8f9a-ea0f75f04960.jpg",
    alt: "Gyeongbokgung Palace in Seoul"
  },
  hongdae: {
    src: "https://commons.wikimedia.org/wiki/Special:FilePath/Hongdae_Street.jpg?width=1400",
    alt: "Hongdae shopping street in Seoul"
  },
  namsan: {
    src: "https://upload.wikimedia.org/wikipedia/en/a/a6/NamsanTower_%28Cropped%29.jpeg",
    alt: "Namsan Seoul Tower"
  },
  airplane: {
    src: "https://www.rd.com/wp-content/uploads/2022/04/GettyImages-1140602972-e1748616001999.jpg",
    alt: "Airplane flying through the sky"
  }
};

const days = [
  {
    day: 0,
    date: "2026-05-14",
    title: "Travel Day",
    location: "Houston, San Francisco, Osaka",
    country: "transit",
    mapQuery: "San Francisco International Airport",
    image: imageFor.airplane,
    weather: null,
    lodging: "In flight",
    events: [
      { time: "2:00 AM", title: "Leave for IAH", note: "Complete Visit Japan Web before landing." },
      { time: "5:00 AM", title: "Flight IAH to SFO" },
      { time: "10:45 AM", title: "Flight SFO to KIX" }
    ]
  },
  {
    day: 1,
    date: "2026-05-15",
    title: "Arrival in Kyoto",
    location: "Osaka to Kyoto",
    country: "japan",
    mapQuery: "Hyatt Place Kyoto",
    image: imageFor.kyoto,
    weather: { label: "Kyoto", lat: 35.0116, lon: 135.7681, fallback: "Forecast pending. Plan for mild spring air, light layers, and a compact umbrella." },
    lodging: "Hyatt Place Kyoto",
    events: [
      { time: "2:50 PM", title: "Land in Osaka" },
      { time: "3:30 PM", title: "Pick up luggage and transit to Kyoto" },
      { time: "After arrival", title: "Walk to hotel and check in" },
      { time: "Evening", title: "7-Eleven essentials" }
    ]
  },
  {
    day: 2,
    date: "2026-05-16",
    title: "Hiroshima & Miyajima",
    location: "Hiroshima, Miyajima",
    country: "japan",
    mapQuery: "Itsukushima Shrine Miyajima",
    image: imageFor.hiroshima,
    weather: { label: "Hiroshima", lat: 34.3853, lon: 132.4553, fallback: "Forecast pending. Bring comfortable shoes and a rain layer for the island leg." },
    lodging: "Hyatt Place Kyoto",
    events: [
      { time: "Morning", title: "Shinkansen to Hiroshima" },
      { time: "Late morning", title: "Peace Museum and Atomic Bomb Dome" },
      { time: "Afternoon", title: "Train and ferry to Miyajima Island" },
      { time: "Afternoon", title: "Itsukushima Jinja Floating Shrine" },
      { time: "Evening", title: "Return to Kyoto" }
    ]
  },
  {
    day: 3,
    date: "2026-05-17",
    title: "Kyoto City Day",
    location: "Kyoto",
    country: "japan",
    mapQuery: "Nishiki Market Kyoto",
    image: imageFor.kyoto,
    weather: { label: "Kyoto", lat: 35.0116, lon: 135.7681, fallback: "Forecast pending. Good day for layers; temples can mean sunny walks and shaded steps." },
    lodging: "Hyatt Place Kyoto",
    events: [
      { time: "Morning", title: "Fushimi Inari Shrine", note: "Red torii gates." },
      { time: "Optional", title: "Kiyomizu-dera Temple", note: "Panoramic Kyoto views." },
      { time: "Afternoon", title: "Kimono Tea Ceremony at Nishiki Orizuruya" },
      { time: "Lunch", title: "Nishiki Market" },
      { time: "Afternoon", title: "Kyoe Kyoto watch making and Ringram" },
      { time: "Evening", title: "Hanamikoji Street, Gion, and Yasaka Pagoda" },
      { time: "Optional", title: "Evening walk: Philosopher's Walk or shopping" }
    ]
  },
  {
    day: 4,
    date: "2026-05-18",
    title: "Arashiyama Bamboo Forest & Hozugawa River Boat",
    location: "Arashiyama, Kyoto",
    country: "japan",
    mapQuery: "Arashiyama Bamboo Grove Kyoto",
    image: imageFor.arashiyama,
    weather: { label: "Kyoto", lat: 35.0116, lon: 135.7681, fallback: "Forecast pending. A light jacket is useful for the scenic train and river." },
    lodging: "Hyatt Place Kyoto",
    events: [
      { time: "Morning", title: "Transit to Arashiyama Bamboo Forest" },
      { time: "Morning", title: "Coffee at % Arabica Arashiyama" },
      { time: "Morning", title: "Arashiyama Bamboo Grove" },
      { time: "Midday", title: "Tenryu-ji Temple and Gardens" },
      { time: "Afternoon", title: "Sagano Scenic Train to Kameoka" },
      { time: "2:00 PM", title: "Hozugawa River Boat Ride" },
      { time: "Evening", title: "Return to Central Kyoto or stroll Kamo River" }
    ]
  },
  {
    day: 5,
    date: "2026-05-19",
    title: "Amanohashidate Tour",
    location: "Amanohashidate, Ine Bay",
    country: "japan",
    mapQuery: "Amanohashidate Kyoto Japan",
    image: imageFor.amanohashidate,
    weather: { label: "Amanohashidate", lat: 35.5576, lon: 135.1918, fallback: "Forecast pending. Coastal breezes and rain are both plausible; pack a layer." },
    lodging: "Hyatt Place Kyoto",
    events: [
      { time: "8:00 AM", title: "Amanohashidate Tour" }
    ]
  },
  {
    day: 6,
    date: "2026-05-20",
    title: "Tokyo City Day: Shibuya",
    location: "Tokyo",
    country: "japan",
    mapQuery: "Shibuya Sky Tokyo",
    image: imageFor.tokyo,
    weather: { label: "Tokyo", lat: 35.6762, lon: 139.6503, fallback: "Forecast pending. Tokyo in late May is usually mild to warm with possible showers." },
    lodging: "Tokyo Shiomi Bay Prince Hotel",
    events: [
      { time: "Morning", title: "Check out: Kyoto hotel" },
      { time: "Midday", title: "Shinkansen from Kyoto to Tokyo" },
      { time: "Afternoon", title: "Check in: Tokyo hotel" },
      { time: "Afternoon", title: "Shibuya Sky" },
      { time: "Afternoon", title: "Explore Shibuya and Shibuya Crossing" },
      { time: "Lunch", title: "Lunch" },
      { time: "Afternoon", title: "Explore Takeshita-dori" },
      { time: "Evening", title: "Shopping" }
    ]
  },
  {
    day: 7,
    date: "2026-05-21",
    title: "Mt. Fuji Day Trip",
    location: "Fuji Kawaguchiko, Tokyo",
    country: "japan",
    mapQuery: "Lake Kawaguchi Japan",
    image: imageFor.fuji,
    weather: { label: "Kawaguchiko", lat: 35.5171, lon: 138.7551, fallback: "Forecast pending. Fuji visibility depends heavily on cloud cover, so clear skies matter most." },
    lodging: "Tokyo Shiomi Bay Prince Hotel",
    events: [
      { time: "9:30 AM", title: "Transit to Fuji Kawaguchiko" },
      { time: "Midday", title: "Kawaguchiko Sightseeing Bus" },
      { time: "4:50 PM", title: "Transit back to Tokyo" },
      { time: "Evening", title: "Explore Akihabara" }
    ]
  },
  {
    day: 8,
    date: "2026-05-22",
    title: "Tokyo City Day: TeamLab Planets, Asakusa, Shinjuku",
    location: "Tokyo",
    country: "japan",
    mapQuery: "Senso-ji Temple Tokyo",
    image: imageFor.teamlab,
    weather: { label: "Tokyo", lat: 35.6762, lon: 139.6503, fallback: "Forecast pending. Keep a compact umbrella in the day bag." },
    lodging: "Tokyo Shiomi Bay Prince Hotel",
    events: [
      { time: "Morning", title: "TeamLab Planets" },
      { time: "Midday", title: "Senso-ji Temple" },
      { time: "Lunch", title: "Lunch at TBD" },
      { time: "Optional", title: "Takeshita Street / Harajuku", note: "Meiji Jingu is nearby." },
      { time: "Evening", title: "Explore Shinjuku" }
    ]
  },
  {
    day: 9,
    date: "2026-05-23",
    title: "Seoul: Myeongdong (Tokyo to Seoul Flight)",
    location: "Seoul",
    country: "transit",
    mapQuery: "Myeongdong Seoul",
    image: imageFor.seoul,
    weather: { label: "Seoul", lat: 37.5665, lon: 126.978, fallback: "Forecast pending. Seoul is usually comfortable in late May; evenings can cool down." },
    lodging: "The Splaisir Seoul Myeongdong",
    events: [
      { time: "Morning", title: "Check out: Tokyo hotel" },
      { time: "8:55 AM", title: "ZIPAIR flight Tokyo to Seoul", note: "Nonstop, 2 hr 30 min." },
      { time: "11:25 AM", title: "Arrive in Seoul" },
      { time: "Afternoon", title: "Check in: Seoul hotel" },
      { time: "Evening", title: "Myeongdong Street" },
      { time: "Evening", title: "Cheonggyecheon Stream" }
    ]
  },
  {
    day: 10,
    date: "2026-05-24",
    title: "Seoul City Day",
    location: "Seoul",
    country: "korea",
    mapQuery: "Gyeongbokgung Palace Seoul",
    image: imageFor.hongdae,
    weather: { label: "Seoul", lat: 37.5665, lon: 126.978, fallback: "Forecast pending. Good walking shoes and a light layer are the move." },
    lodging: "The Splaisir Seoul Myeongdong",
    events: [
      { time: "Morning", title: "Namsan Seoul Tower" },
      { time: "Midday", title: "Gyeongbokgung Palace" },
      { time: "Afternoon", title: "Bukchon Hanok Village" },
      { time: "Afternoon", title: "Jogyesa Temple in Insadong" },
      { time: "Evening", title: "Hongdae Shopping" }
    ]
  },
  {
    day: 11,
    date: "2026-05-25",
    title: "Gangnam, Starfield Library & Han River",
    location: "Seoul",
    country: "korea",
    mapQuery: "Banpo Hangang Park Seoul",
    image: imageFor.namsan,
    weather: { label: "Seoul", lat: 37.5665, lon: 126.978, fallback: "Forecast pending. Save a layer for the Han River evening." },
    lodging: "The Splaisir Seoul Myeongdong",
    events: [
      { time: "Midday", title: "Bongeunsa Temple and Gangnam Style Sculpture" },
      { time: "Afternoon", title: "Starfield Library" },
      { time: "Evening", title: "Banpo Han River Park" },
      { time: "Optional", title: "Dongdaemun Design Plaza" }
    ]
  },
  {
    day: 12,
    date: "2026-05-26",
    title: "Seoul to Tokyo",
    location: "Seoul, Tokyo",
    country: "transit",
    mapQuery: "Tokyo Shiomi Bay Prince Hotel",
    image: imageFor.tokyo,
    weather: { label: "Tokyo", lat: 35.6762, lon: 139.6503, fallback: "Forecast pending. Return-to-Tokyo day; watch flight timing before adding plans." },
    lodging: "Tokyo Shiomi Bay Prince Hotel",
    events: [
      { time: "Morning", title: "Check out: Seoul hotel" },
      { time: "9:45 AM", title: "Jeju Air flight Seoul to Tokyo", note: "Nonstop, 2 hr 30 min." },
      { time: "12:15 PM", title: "Arrive in Tokyo" },
      { time: "Afternoon", title: "Check in: Tokyo hotel" }
    ]
  },
  {
    day: 13,
    date: "2026-05-27",
    title: "Open Tokyo Day",
    location: "Tokyo",
    country: "japan",
    mapQuery: "Tokyo onsen sumo show matcha",
    image: imageFor.tokyo,
    weather: { label: "Tokyo", lat: 35.6762, lon: 139.6503, fallback: "Forecast pending. Keep this day flexible for weather-sensitive plans." },
    lodging: "Tokyo Shiomi Bay Prince Hotel",
    events: [
      { time: "All day", title: "Tokyo day" },
      { time: "Flexible", title: "Onsen, matcha, sumo show, or open picks" }
    ]
  },
  {
    day: 14,
    date: "2026-05-28",
    title: "Fly Home",
    location: "Tokyo, Houston, Austin",
    country: "transit",
    mapQuery: "Narita International Airport",
    image: imageFor.airplane,
    weather: { label: "Tokyo", lat: 35.6762, lon: 139.6503, fallback: "Forecast pending. Leave margin for airport transfer and last-minute packing." },
    lodging: "Homeward",
    events: [
      { time: "1:00 PM", title: "Leave for NRT" },
      { time: "5:00 PM", title: "Flight NRT to IAH" },
      { time: "4:30 PM", title: "Iman's IAH to AUS flight" }
    ]
  }
];

const weatherLabels = {
  0: "Clear",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Cloudy",
  45: "Fog",
  48: "Fog",
  51: "Light drizzle",
  53: "Drizzle",
  55: "Heavy drizzle",
  61: "Light rain",
  63: "Rain",
  65: "Heavy rain",
  71: "Light snow",
  73: "Snow",
  75: "Heavy snow",
  80: "Rain showers",
  81: "Rain showers",
  82: "Heavy showers",
  95: "Thunderstorm",
  96: "Thunderstorm",
  99: "Thunderstorm"
};

const countryNames = {
  japan: "Japan",
  korea: "Korea",
  transit: "Transit"
};

const shortFormatter = new Intl.DateTimeFormat("en-US", {
  weekday: "short",
  month: "short",
  day: "numeric"
});

const longFormatter = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  month: "long",
  day: "numeric"
});

const dayGrid = document.querySelector("#dayGrid");
const dayRail = document.querySelector("#dayRail");
const filterButtons = [...document.querySelectorAll("[data-filter]")];
const scheduleSearch = document.querySelector("#scheduleSearch");
const resultsLine = document.querySelector("#resultsLine");

let activeFilter = "all";
let activeQuery = "";
let cardObserver;

function normalize(value) {
  return String(value).trim().toLowerCase();
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    };
    return entities[character];
  });
}

function displayDate(date, formatter = shortFormatter) {
  return formatter.format(new Date(`${date}T12:00:00`));
}

function getSearchText(day) {
  return [
    day.day,
    day.date,
    day.title,
    day.location,
    countryNames[day.country],
    day.lodging,
    day.events.map((event) => `${event.time} ${event.title} ${event.note || ""}`).join(" ")
  ].join(" ");
}

function getMapUrl(query) {
  const params = new URLSearchParams({
    api: "1",
    query
  });
  return `https://www.google.com/maps/search/?${params.toString()}`;
}

function render() {
  dayRail.innerHTML = days
    .map(
      (day) => `
        <button
          class="day-chip"
          type="button"
          data-target="day-${day.day}"
          data-day-id="${day.day}"
          data-country="${day.country}"
          aria-label="Jump to Day ${day.day}, ${escapeHtml(day.title)}"
        >
          Day ${day.day}
          <span>${displayDate(day.date)}</span>
        </button>
      `
    )
    .join("");

  dayGrid.innerHTML = `${days
    .map(renderDay)
    .join("")}<p class="empty-state" id="emptyState" hidden>No matching days. Clear search or switch filters.</p>`;

  bindRail();
  updateFilters();
  observeCards();
  updateWeather();
}

function renderDay(day) {
  return `
    <article
      class="day-card"
      id="day-${day.day}"
      data-country="${day.country}"
      data-day-id="${day.day}"
      data-search="${escapeHtml(normalize(getSearchText(day)))}"
    >
      <div class="day-media">
        <img src="${escapeHtml(day.image.src)}" alt="${escapeHtml(day.image.alt)}" loading="lazy" />
        <span class="location-pill">${escapeHtml(day.location)}</span>
      </div>
      <div class="day-body">
        <div class="day-labels">
          <span>Day ${day.day}</span>
          <span data-country-label="${day.country}">${countryNames[day.country]}</span>
        </div>
        <div class="day-heading">
          <p class="day-date">${displayDate(day.date, longFormatter)}</p>
          <h3>${escapeHtml(day.title)}</h3>
        </div>
        <div class="day-meta">
          ${renderWeather(day)}
          <div class="lodging-box">
            <strong>Stay</strong>
            <p>${escapeHtml(day.lodging)}</p>
          </div>
        </div>
        <div class="card-actions">
          <a class="map-link" href="${getMapUrl(day.mapQuery)}" target="_blank" rel="noreferrer">
            <span aria-hidden="true">↗</span>
            Map
          </a>
        </div>
        <ul class="timeline">
          ${day.events.map(renderEvent).join("")}
        </ul>
      </div>
    </article>
  `;
}

function renderWeather(day) {
  if (!day.weather) {
    return `
      <div class="weather-box">
        <strong>Weather</strong>
        <p>In flight and airports.</p>
      </div>
    `;
  }

  return `
    <div
      class="weather-box"
      data-weather
      data-date="${day.date}"
      data-lat="${day.weather.lat}"
      data-lon="${day.weather.lon}"
    >
      <strong>${escapeHtml(day.weather.label)} weather</strong>
      <p>${escapeHtml(day.weather.fallback)}</p>
    </div>
  `;
}

function renderEvent(event) {
  const isOpen = ["TBD", "Optional", "Flexible", "All day"].includes(event.time);

  return `
    <li class="${isOpen ? "event--open" : ""}">
      <time>${escapeHtml(event.time)}</time>
      <span>
        <span class="event-title">${escapeHtml(event.title)}</span>
        ${event.note ? `<span class="event-note">${escapeHtml(event.note)}</span>` : ""}
      </span>
    </li>
  `;
}

function bindRail() {
  dayRail.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelector(`#${button.dataset.target}`)?.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });
  });
}

function updateFilters() {
  const cards = [...document.querySelectorAll(".day-card")];
  const chips = [...dayRail.querySelectorAll(".day-chip")];
  const emptyState = document.querySelector("#emptyState");
  let visibleCount = 0;

  cards.forEach((card) => {
    const matchesFilter = activeFilter === "all" || card.dataset.country === activeFilter;
    const matchesSearch = !activeQuery || card.dataset.search.includes(activeQuery);
    const isVisible = matchesFilter && matchesSearch;

    card.classList.toggle("is-hidden", !isVisible);
    visibleCount += isVisible ? 1 : 0;
  });

  chips.forEach((chip) => {
    const matchingCard = document.querySelector(`#${chip.dataset.target}`);
    chip.classList.toggle("is-hidden", matchingCard?.classList.contains("is-hidden"));
  });

  if (emptyState) emptyState.hidden = visibleCount !== 0;

  if (resultsLine) {
    const noun = visibleCount === 1 ? "day" : "days";
    resultsLine.textContent =
      visibleCount === days.length ? `Showing all ${days.length} days` : `Showing ${visibleCount} ${noun}`;
  }
}

function setActiveChip(id) {
  dayRail.querySelectorAll(".day-chip").forEach((chip) => {
    chip.classList.toggle("is-current", chip.dataset.target === id);
  });
}

function observeCards() {
  if (!("IntersectionObserver" in window)) return;

  if (cardObserver) cardObserver.disconnect();

  cardObserver = new IntersectionObserver(
    (entries) => {
      const visibleEntry = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (visibleEntry) setActiveChip(visibleEntry.target.id);
    },
    {
      rootMargin: "-35% 0px -50% 0px",
      threshold: [0.2, 0.45, 0.7]
    }
  );

  document.querySelectorAll(".day-card").forEach((card) => cardObserver.observe(card));
}

async function updateWeather() {
  const boxes = [...document.querySelectorAll("[data-weather]")];

  await Promise.all(
    boxes.map(async (box) => {
      const { date, lat, lon } = box.dataset;
      const url = new URL("https://api.open-meteo.com/v1/forecast");
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 7000);

      url.search = new URLSearchParams({
        latitude: lat,
        longitude: lon,
        daily: "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max",
        temperature_unit: "fahrenheit",
        timezone: "auto",
        start_date: date,
        end_date: date
      }).toString();

      try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) throw new Error("Forecast unavailable");
        const data = await response.json();
        const index = data.daily?.time?.indexOf(date);
        if (index === -1 || index === undefined) throw new Error("Date outside forecast range");

        const high = Math.round(data.daily.temperature_2m_max[index]);
        const low = Math.round(data.daily.temperature_2m_min[index]);
        const rain = data.daily.precipitation_probability_max[index];
        const code = data.daily.weather_code[index];
        const label = weatherLabels[code] || "Forecast";

        box.dataset.state = "live";
        box.innerHTML = `
          <strong>${label}</strong>
          <p>${low}°F to ${high}°F${rain === null || rain === undefined ? "" : `, ${rain}% rain chance`}.</p>
        `;
      } catch {
        box.dataset.state = "fallback";
      } finally {
        window.clearTimeout(timeout);
      }
    })
  );
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });
    updateFilters();
  });
});

scheduleSearch?.addEventListener("input", (event) => {
  activeQuery = normalize(event.target.value);
  updateFilters();
});

render();
