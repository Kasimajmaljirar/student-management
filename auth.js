document.addEventListener("DOMContentLoaded", function () {
    const token = localStorage.getItem("token");

    if (!token) {
        // Redirect to login if token is not found
        window.location.href = "index.html";
    }
});
