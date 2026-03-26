let users = JSON.parse(localStorage.getItem("users")) || [];
function register(e) {
    e.preventDefault();
    console.log("Đã gọi hàm!");
    let username = document.getElementById("username").value.trim();
    console.log("username", username);
    if(username.length == 0) {
        showErrorName("Tên không được để trống!", "block");
        return;
    }
    if(username.length < 3) {
        showErrorName("Tên phải nhiều hơn 2 ký tự!", "block");
        return;
    }
    showErrorName("", "none");
    // showErrorName("Tên phải có ký tự đặc biệt!");
    let email = document.getElementById("email").value.trim();
    if(!validateEmail(email)) {
        showErrorEmail("Email không đúng định dạng", "block");
        return;
    } else {
        showErrorEmail("", "none");
    }
    for(let i = 0; i < users.length; i++) {
        if(users[i].email == email) {
            console.log("Email đã tồn tại");
            showErrorEmail("Email đã tồn tại", "block");
            return;
        }
    }
    showErrorEmail("", "none");
    let password = document.getElementById("password").value.trim();
    if(password.length < 8) {
        document.querySelector(".error-password").style.display = "block";
        return;
    } else {
        document.querySelector(".error-password").style.display = "none";
    }
    let confirmPassword = document.getElementById("confirmPassword").value.trim();
    if(password !== confirmPassword) {
        document.querySelector(".error-confirm-password").style.display = "block";
    } else {
        document.querySelector(".error-confirm-password").style.display = "none";
    }
    let user = {
        id: Math.floor(Math.random()*999999) + new Date().getMilliseconds(),
        name: username,
        email: email,
        password: password
    };
    console.log("user", user);
    users.push(user);
    localStorage.setItem("users", JSON.stringify(users));
    document.location.href = "./login.html";
}
function showErrorName(errorName, display) {
    document.querySelector(".error-name").textContent = errorName;
    document.querySelector(".error-name").style.display = display;
}
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
}
function showErrorEmail(errorEmail, display) {
    document.querySelector(".error-email").textContent = errorEmail;
    document.querySelector(".error-email").style.display = display;
}