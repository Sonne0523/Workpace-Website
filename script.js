// Default sites data
let defaultSites = [
  {
    name: "Google",
    url: "https://www.google.com",
    logo: "https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png",
  },
  {
    name: "YouTube",
    url: "https://www.youtube.com",
    logo: "https://upload.wikimedia.org/wikipedia/commons/b/b8/YouTube_Logo_2017.svg",
  },
  {
    name: "GitHub",
    url: "https://www.github.com",
    logo: "https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png",
  },
  {
    name: "Wikipedia",
    url: "https://www.wikipedia.org",
    logo: "https://upload.wikimedia.org/wikipedia/commons/6/63/Wikipedia-logo.png",
  },
  {
    name: "Twitter",
    url: "https://www.twitter.com",
    logo: "https://abs.twimg.com/icons/apple-touch-icon-192x192.png",
  },
];

// Load saved or default data
let sites = JSON.parse(localStorage.getItem("workspaceSites")) || defaultSites;

const workspace = document.getElementById("workspace");
const editButton = document.getElementById("editButton");
const modal = document.getElementById("editModal");
const closeModal = document.getElementById("closeModal");
const saveSites = document.getElementById("saveSites");
const addSite = document.getElementById("addSite");
const siteList = document.getElementById("siteList");

function renderSites() {
  workspace.innerHTML = "";
  sites.forEach((site) => {
    const box = document.createElement("a");
    box.className = "box";
    box.href = site.url;
    box.target = "_blank";
    box.innerHTML = `<img src="${site.logo}" alt="${site.name}"><span>${site.name}</span>`;
    workspace.appendChild(box);
  });
}

function openEditor() {
  modal.style.display = "flex";
  siteList.innerHTML = "";
  sites.forEach((site, index) => {
    siteList.innerHTML += `
      <div class="site-item">
        <input type="text" placeholder="Name" value="${site.name}" data-index="${index}" data-field="name">
        <input type="text" placeholder="URL" value="${site.url}" data-index="${index}" data-field="url">
        <input type="text" placeholder="Logo URL" value="${site.logo}" data-index="${index}" data-field="logo">
      </div>
      <hr>
    `;
  });
}

function saveData() {
  const inputs = siteList.querySelectorAll("input");
  inputs.forEach((input) => {
    const index = input.dataset.index;
    const field = input.dataset.field;
    sites[index][field] = input.value;
  });
  localStorage.setItem("workspaceSites", JSON.stringify(sites));
  renderSites();
  modal.style.display = "none";
}

addSite.addEventListener("click", () => {
  sites.push({ name: "New Site", url: "https://", logo: "" });
  openEditor();
});

editButton.addEventListener("click", openEditor);
closeModal.addEventListener("click", () => (modal.style.display = "none"));
saveSites.addEventListener("click", saveData);

renderSites();
