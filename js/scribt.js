document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("nameInput");
  const button = document.getElementById("submitBtn");

  console.log("DOM READY");

  button.addEventListener("click", () => {
    const value = input.value.trim();
    console.log("Submit:", value);

    if (value === "") {
      alert("Nama belum diisi");
    } else {
      alert("Selamat datang, " + value);
    }
  });
});
