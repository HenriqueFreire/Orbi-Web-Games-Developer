const BASE_URL = 'https://api.thecatapi.com/v1/images/search';
const catBtn = document.getElementById('change-cat');
const catImg = document.getElementById('cat');

const getCats = async () => {
  try {
    const response = await fetch(BASE_URL);
    const json = await response.json();
    return json[0].url;
  } catch (err) {
    console.error('Erro ao buscar imagem:', err.message);
    return '';
  }
};

const loadImg = async () => {
  const imgUrl = await getCats();
  if (imgUrl) {
    catImg.src = imgUrl;
  }
};

catBtn.addEventListener('click', loadImg);
loadImg();
