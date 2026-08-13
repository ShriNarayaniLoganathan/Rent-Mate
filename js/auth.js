// ================================
// RENTMATE AUTH STATE
// ================================

const loggedInUser =
    localStorage.getItem("rentmateUser");


// ================================
// DASHBOARD LINKS
// ================================

const dashboardLinks =
    document.querySelectorAll(".dashboard-link");


// ================================
// LOGIN LINKS
// ================================

const loginLinks =
    document.querySelectorAll(".login-link");


// ================================
// SHOW / HIDE
// ================================

if (loggedInUser) {

    // User logged in
    dashboardLinks.forEach(link => {
        link.style.display = "inline-flex";
    });

    loginLinks.forEach(link => {
        link.style.display = "none";
    });

} else {

    // User not logged in
    dashboardLinks.forEach(link => {
        link.style.display = "none";
    });

    loginLinks.forEach(link => {
        link.style.display = "inline-flex";
    });

}