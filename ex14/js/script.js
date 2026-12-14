const NATURAL_WONDERS = [
  {
    id: 1,
    title: "1. Vịnh Hạ Long",
    description:
      "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
    image: "images/1-vinh-ha-long.jpg",
    alt: "Vịnh Hạ Long với những đảo đá vôi trên mặt nước xanh",
    width: 1280,
    height: 855,
  },
  {
    id: 2,
    title: "2. Hang Sơn Đoòng",
    description:
      "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
    image: "images/2-son-doong.jpg",
    alt: "Bên trong Hang Sơn Đoòng với giếng trời và thảm thực vật",
    width: 768,
    height: 1024,
  },
  {
    id: 3,
    title: "3. Thác Bản Giốc",
    description: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
    image: "images/3-thac-ban-gioc.jpg",
    alt: "Thác Bản Giốc hùng vĩ giữa núi rừng Cao Bằng",
    width: 1280,
    height: 960,
  },
  {
    id: 4,
    title: "4. Fansipan",
    description: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.",
    image: "images/4-fansipan.jpg",
    alt: "Biển mây nhìn từ đỉnh Fansipan",
    width: 1280,
    height: 854,
  },
  {
    id: 5,
    title: "5. Đồng bằng sông Cửu Long",
    description: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
    image: "images/5-mekong.jpg",
    alt: "Chợ nổi trên sông tại Đồng bằng sông Cửu Long",
    width: 1280,
    height: 853,
  },
  {
    id: 6,
    title: "6. Động Phong Nha",
    description:
      "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
    image: "images/6-phong-nha.jpg",
    alt: "Hệ thống thạch nhũ kỳ vĩ trong Động Phong Nha",
    width: 1280,
    height: 763,
  },
];

function createWonderCard(wonder) {
  const article = document.createElement("article");
  article.className = "wonder-card";

  const img = document.createElement("img");
  img.src = wonder.image;
  img.alt = wonder.alt;
  img.width = wonder.width;
  img.height = wonder.height;
  img.loading = "lazy";

  const body = document.createElement("div");
  body.className = "wonder-card-body";

  const heading = document.createElement("h2");
  heading.textContent = wonder.title;

  const summary = document.createElement("p");
  summary.textContent = wonder.description;

  body.append(heading, summary);
  article.append(img, body);
  return article;
}

function renderWonders(wonders) {
  const grid = document.getElementById("wonder-grid");
  if (!grid) {
    return;
  }

  const fragment = document.createDocumentFragment();
  wonders.forEach((wonder) => {
    fragment.appendChild(createWonderCard(wonder));
  });
  grid.replaceChildren(fragment);
}

renderWonders(NATURAL_WONDERS);
