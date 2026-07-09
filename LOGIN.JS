// ===============================
// DATA AKUN
// ===============================

const akun = [
    {
        username: "admin",
        password: "admin123",
        role: "Admin"
    },
    {
        username: "pengguna",
        password: "user123",
        role: "Pengguna"
    },
    {
        username: "internal",
        password: "internal123",
        role: "Internal"
    }
];

// ===============================
// AUTO ISI LOGIN
// ===============================

function isiLogin(user, pass){

    document.getElementById("username").value = user;
    document.getElementById("password").value = pass;

}

// ===============================
// LOGIN
// ===============================

document.getElementById("loginForm").addEventListener("submit", function(e){

    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    const user = akun.find(function(data){

        return data.username === username &&
               data.password === password;

    });

    if(user){

        // Simpan status login
        localStorage.setItem("login","true");
        localStorage.setItem("username",user.username);
        localStorage.setItem("role",user.role);

        alert("Selamat datang " + user.role + "!");

        window.location.href = "index.html";

    }else{

        alert("Username atau Password salah!");

    }

});