const phoneTiles = document.querySelectorAll(".app-tile");

phoneTiles.forEach((tile) => {
  tile.addEventListener("click", () => {
    const platform = tile.dataset.problem || "plataforma digital";
    const text = `Olá! Quero avaliar juridicamente a recuperação da minha conta em ${platform}.`;
    const url = `https://api.whatsapp.com/send/?phone=5517997011963&text=${encodeURIComponent(text)}&type=phone_number&app_absent=0`;
    window.location.href = url;
  });
});
