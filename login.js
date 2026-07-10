const form = document.getElementById("loginForm");
const pesan = document.getElementById("loginMessage");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();
    const role = document.getElementById("role").value;

    if (username === "" || password === "") {

        pesan.style.color = "red";
        pesan.innerHTML = "Username dan Password harus diisi.";

        return;
    }

    // Simpan status login
    localStorage.setItem("loginStatus", "true");
    localStorage.setItem("username", username);
    localStorage.setItem("role", role);

    pesan.style.color = "green";
    pesan.innerHTML = "Login Berhasil...";

    setTimeout(function () {

        window.location.href = "index.html";

    }, 1000);

});