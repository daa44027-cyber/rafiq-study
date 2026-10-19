
document.addEventListener("DOMContentLoaded", () => {
  console.log("دراسة رفيق جاهز للعمل");

  const buttons = document.querySelectorAll("button");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      console.log("تم الضغط على:", button.textContent);
    });
  });
});
