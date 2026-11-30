var SPOTIFY_LINK = "https://open.spotify.com/track/4xoY4lZNoTjEuHsSmhgF1G?si=2a187owCRgyiLZ7FKwu2aA&utm_source=copy-link";
var MUSIC_TITLE = "now playing: my little playlist";
var MUSIC_NOTE = "songs for late nights, long drives and quiet days.";

var ARCHIVES = [
  { title: "Event Poster Archive", desc: "A collection of event posters and promotional materials personally designed by me", date: "", img: "archive1.jpg", link: "https://canva.link/9r7bkbdjjd79ohi" },
  { title: "Certificate of Appreciation", desc: "A collection of certificates of appreciation received for my involvement, contributions, and participation in various events, programmes, and activities throughout my academic journey.", date: "", img: "archive4.jpg", link: "https://canva.link/rdpzvdvmwyhmmsq" },
  { title: "Project IMD263 (Magazine)", desc: "A magazine created as my final project for IMD263, showcasing my skills in content planning, layout design, visual storytelling, and multimedia publishing.", date: "", img: "archive2.jpg", link: "https://online.fliphtml5.com/IMD263_FOODMAGAZINE/IMD263-FOOD-MAGAZINE/" },
  { title: "Video Teaser Project IMD361", desc: "A video project created for IMD316 (Multimedia for Information Presentation), showcasing my skills in video editing, storytelling, visual composition, and multimedia production using creative tools.", date: "", img: "archive3.jpg", link: "https://youtu.be/xpCcEPg9CNE?si=08Mg4b1Ob8WqoBSD" }
];

var GALLERY = [
  { title: "Personal", prefix: "personal", captions: [
    "Personal 1", "Personal 2", "Personal 3", "Personal 4", "Personal 5"
  ]},
  { title: "Family", prefix: "family", captions: [
    "Family 1", "Family 2", "Family 3", "Family 4", "Family 5"
  ]},
  { title: "Friends", prefix: "friend", captions: [
    "Friend 1", "Friend 2", "Friend 3", "Friend 4", "Friend 5", "Friend 6", "Friend 7", "Friend 8"
  ]},
  { title: "Events", prefix: "event", captions: [
    "Future Skills Workshop", "Fire Drill Kolej SAB", "Mental Health : Zero to Hero", "Unilove: Write your own plot Vol 1", "Mahabbah Ukhuwah", "Kesihatan Mental LGBTQ Vol 1",
    "Hi Tea JPK 25/26", "Mental Health: Zero to Hero", "Unilove: Write your own plot Vol 2", "Registration new intake Day -1", "Registration new intake Day -2", "Ladies Game On",
    "Future Skills Workshop", "LGBTQ Vol 2", "Malam Jalinan Kasih 2.0", "LGBTQ Vol 3", "MJKC 2.0", "Mahabbah Ukhuwah 2.0"
  ]},
  { title: "University Life", prefix: "university", captions: [
    "Supervisory Leadership Course : Sekolah Sains Segamat", "Appointment of the college representative committee", "Beauty with Brain", "Program Citra Kasih", "Sport between collage (SUKOL)", "Ayuh Belia Negeri Johor",
    "Supervisory Leadership Course : Sekolah Sains Segamat", "Trip at Gunung Ledang", "MJKC 3.0", "Final Exam Semester 2", "With Classmate 5B", "SUKOL", "Trip to National Archives"
  ]}
];

var projectTotal = 12;
var PROJECT_CAPTIONS = [
  "Participated in an <b>audit management process</b> during my internship, assisting with document verification, record checking, and administrative tasks to ensure accurate documentation and proper record management.",
  "Served as a <b>presenter for the NextGen Entrepreneurship Programme</b>, delivering information and engaging with the audience throughout the event while gaining experience in public speaking, communication, and event presentation.",
  "Served as the <b>Programme Leader for Future Skills Workshop</b>, overseeing the planning, coordination, and execution of the programme while managing the committee, ensuring smooth operations, and developing leadership, teamwork, and event management skills.",
  "Served as the <b>Master of Ceremony (MC)</b> for the <i>Special School Prefect Leadership Programme</i> organised by the <i>Rakan Kaunselor Club</i>, managing the event flow and engaging with participants while developing public speaking, communication, and leadership skills.",
  "Served as the <b>Multimedia Committee</b> for the <i>Former JPK Hi-Tea &amp; Farewell Programme</i>, responsible for preparing multimedia materials and supporting the event's visual and technical needs to ensure smooth programme execution.",
  "Supported the <i>Mental Health Programme Series 1</i> as part of the <b>multimedia team</b>, contributing to the programme’s visual presentation and creative elements while assisting with multimedia preparations throughout the event",
  "Assisted as a <b>Technical Audio Committee Member</b> for the <i>Check In Baitullah Programme</i>, supporting audio equipment setup and sound management to ensure clear audio delivery and smooth technical operations throughout the event.",
  "Assisted in <b>managing student registration for college-related activities</b>, ensuring a smooth registration process, organizing participant information, and providing support to students throughout the registration session.",
  "Contributed to the <b>multimedia and technical team</b>, handling visual materials, technical equipment, and event support to ensure smooth programme delivery and a well-organized event experience.",
  "Served as a <b>Discipline Committee Member</b> for <i>UniLove: Write Your Own Plot Series 1</i>, assisting with crowd control, maintaining order, and ensuring participants followed programme guidelines throughout the event.",
  "Assisted the <b>Audio Visual team</b> for <i>Mental Health Programme: LGBT Series 2</i>, supporting the technical setup and operation of audio-visual equipment to ensure smooth presentations and programme flow throughout the event.",
  "Served as a <b>Registration and Food Committee Member</b> for <i>Sulam: Safe Internet Carnival</i>, the Semester 5 final event, assisting with participant registration, food distribution, and event coordination to ensure a smooth and organized programme."
];

var playing = false;
var sparkColors = ["#FF00FF", "#FF69B4", "#FFFFFF"];

var PH = "data:image/svg+xml;utf8," + encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600'><rect width='800' height='600' fill='#111'/>" +
  "<rect x='20' y='20' width='760' height='560' fill='none' stroke='#FF00FF' stroke-width='3' stroke-dasharray='12'/>" +
  "<text x='400' y='310' fill='#FF69B4' font-family='Georgia' font-size='38' text-anchor='middle'>Your Photo Here</text></svg>"
);

document.addEventListener("error", function (e) {
  var img = e.target;

  if (img.tagName == "IMG" && !img.dataset.failed) {
    img.dataset.failed = "1";
    img.src = PH;
  }
}, true);

function plainText(html) {
  return html.replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/"/g, "&quot;");
}

function showTime() {
  var days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  var now = new Date();
  var h = now.getHours();
  var m = now.getMinutes();
  var greeting;

  if (m < 10) {
    m = "0" + m;
  }

  if (h < 12) {
    greeting = "Good morning";
  } else if (h < 18) {
    greeting = "Good afternoon";
  } else {
    greeting = "Good evening";
  }

  document.getElementById("greeting").innerHTML = greeting + ", and welcome!";

  document.getElementById("clock").innerHTML =
    days[now.getDay()] + ", " + now.getDate() + " " +
    months[now.getMonth()] + " " + now.getFullYear() + " | " + h + ":" + m;
}

function buildGallery() {
  var html = "";
  var g, n, name, text, list;

  for (g = 0; g < GALLERY.length; g++) {
    list = GALLERY[g].captions;
    html += '<h3 class="small-title">' + GALLERY[g].title + '</h3><div class="gal-grid">';

    for (n = 1; n <= list.length; n++) {
      name = GALLERY[g].prefix + n;
      text = list[n - 1];

      html += '<div class="gal-item">' +
        '<img src="' + name + '.jpg" alt="' + text + '" loading="lazy" onclick="openBox(this)">' +
        '<span>' + text + '</span>' +
        '</div>';
    }

    html += '</div>';
  }

  document.getElementById("galleryBody").innerHTML = html;
}

function buildProjects() {
  var html = "";
  var n, name, text;

  for (n = 1; n <= projectTotal; n++) {
    name = "project" + n;
    text = PROJECT_CAPTIONS[n - 1] || name;

    html += '<div class="card photo-card">' +
      '<div class="imgbox"><img src="' + name + '.jpg" alt="' + plainText(text) + '" onclick="openBox(this)"></div>' +
      '<div class="cap"><p>' + text + '</p></div>' +
      '</div>';
  }

  document.getElementById("projGrid").innerHTML = html;
}

function buildArchives() {
  var html = "";
  var i, a, num, title, date, external;

  for (i = 0; i < ARCHIVES.length; i++) {
    a = ARCHIVES[i];
    num = (i + 1 < 10 ? "0" : "") + (i + 1);
    title = a.title;

    if (a.link) {
      external = (a.link.charAt(0) != "#");

      title = '<a href="' + a.link + '"' +
        (external ? ' target="_blank" rel="noopener"' : '') +
        '>' + a.title + '<span class="a-arrow">&#8599;</span></a>';
    }

    date = a.date ? '<span class="a-date">' + a.date + '</span>' : '';

    html += '<article class="a-row">' +
      '<span class="a-num">' + num + '</span>' +
      '<div><h3 class="a-title">' + title + '</h3>' +
      '<p class="a-desc">' + a.desc + '</p>' + date + '</div>' +
      '<div class="a-thumb"><img src="' + a.img + '" alt="' + a.title + '" loading="lazy" onclick="openBox(this)"></div>' +
      '</article>';
  }

  document.getElementById("archiveList").innerHTML = html;
}

function buildMusic() {
  var url = SPOTIFY_LINK.split("?")[0].replace(
    /open\.spotify\.com\/(intl-[a-z-]+\/)?(embed\/)?/,
    "open.spotify.com/embed/"
  );

  document.getElementById("spotifyFrame").src = url;
  document.getElementById("musicTitle").textContent = MUSIC_TITLE;
  document.getElementById("musicNote").textContent = MUSIC_NOTE;
}

function openBox(img) {
  document.getElementById("lbImg").src = img.src;
  document.getElementById("lbCap").textContent = img.alt;
  document.getElementById("lightbox").style.display = "flex";
}

function closeBox() {
  document.getElementById("lightbox").style.display = "none";
}

function playMusic() {
  var p = document.getElementById("bgm").play();

  if (p && p.catch) {
    p.catch(function () {});
  }

  playing = true;
  document.getElementById("musicBtn").innerHTML = "&#128266;";
}

function pauseMusic() {
  document.getElementById("bgm").pause();
  playing = false;
  document.getElementById("musicBtn").innerHTML = "&#128263;";
}

function toggleMusic() {
  if (playing) {
    pauseMusic();
  } else {
    playMusic();
  }
}

function buildGlitter(id, total) {
  var html = "";
  var i, size, c;

  for (i = 0; i < total; i++) {
    size = 2 + Math.random() * 4;
    c = sparkColors[Math.floor(Math.random() * 3)];

    html += '<span class="spark" style="left:' + Math.random() * 100 + '%;top:' + Math.random() * 100 +
      '%;width:' + size + 'px;height:' + size + 'px;background:' + c +
      ';animation-duration:' + (2 + Math.random() * 3) + 's;animation-delay:' + Math.random() * 5 + 's"></span>';
  }

  document.getElementById(id).innerHTML = html;
}

function enterSite() {
  document.getElementById("welcome").style.display = "none";
  document.body.style.overflow = "auto";
  playMusic();
}

function keyPress(e) {
  if (e.key == "Escape") {
    closeBox();
  }

  if (e.key == "Enter" && document.getElementById("welcome").style.display != "none") {
    enterSite();
  }
}

function toggleMenu() {
  document.getElementById("menu").classList.toggle("open");
}

function startReveal() {
  if (!("IntersectionObserver" in window)) {
    return;
  }

  var items = document.querySelectorAll(
    ".section-title, .section-sub, .card, .t-item, .a-row, .gal-item, .a-label, .music-wrap, .contact-box, .mapbox"
  );

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        var el = entry.target;
        el.classList.add("in");
        observer.unobserve(el);

        setTimeout(function () {
          el.classList.remove("reveal");
          el.classList.remove("in");
        }, 1000);
      }
    });
  }, { threshold: 0.08 });

  items.forEach(function (el) {
    el.classList.add("reveal");
    observer.observe(el);
  });
}

function startNavHighlight() {
  if (!("IntersectionObserver" in window)) {
    return;
  }

  var links = document.querySelectorAll("#menu a");
  var sections = document.querySelectorAll("main section");

  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        links.forEach(function (link) {
          link.classList.toggle("active", link.getAttribute("href") == "#" + entry.target.id);
        });
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });

  sections.forEach(function (s) {
    spy.observe(s);
  });

  links.forEach(function (link) {
    link.addEventListener("click", function () {
      document.getElementById("menu").classList.remove("open");
    });
  });
}

function startPage() {
  buildGallery();
  buildProjects();
  buildArchives();
  buildMusic();

  buildGlitter("glitterWelcome", 70);
  buildGlitter("glitterSite", 60);

  showTime();

  document.getElementById("year").innerHTML = new Date().getFullYear();

  startReveal();
  startNavHighlight();
}