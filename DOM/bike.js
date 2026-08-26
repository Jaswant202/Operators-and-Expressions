document.addEventListener("DOMContentLoaded", () => {
  const redBikeImg = "https://media.zigcdn.com/media/content/2024/Jan/cover_65b0dca4ca20c.jpg";
  const blueBikeImg = "https://cdn.bikedekho.com/upload/userfiles/images/62b96575cf7f5.jpg?tr=w-420";
  const greenBikeImg = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMncu38C5ouemdNjX1gpE5I5tTPKY9mNy2Nqjo9xc74KbCch6qcrL4drpl&s=10";
  const cards = document.querySelectorAll(".card");
  cards.forEach((card, index) => {
    const bikeImg = card.querySelector("img");
    const redBtn = card.querySelector(".ball.red");
    const blueBtn = card.querySelector(".ball.black");
    const greenBtn = card.querySelector(".ball.green");
    if (redBtn && bikeImg) {
      redBtn.addEventListener("click", () => {
        bikeImg.src = redBikeImg;
      });
    }
    if (blueBtn && bikeImg) {
      blueBtn.addEventListener("click", () => {
        bikeImg.src = blueBikeImg;
      });
    }
    if (greenBtn && bikeImg) {
      greenBtn.addEventListener("click", () => {
        bikeImg.src = greenBikeImg;
      });
    }
  });
});