const SECRET_CODE = "P1LL0WP4R4D153-53CR3T-C0D3";
const TARGET_PAGE = "../../../pillow-dress-up/index.html";

document.getElementById("secret-portal-img").addEventListener("click", () => {
const enteredCode = window.prompt("Enter your game card code to continue:");


// if cancelled
if (enteredCode === null) {
    return;
}

if (enteredCode.trim() === SECRET_CODE) {window.location.href = TARGET_PAGE;}
 else {window.alert("Incorrect secret code! I guess you'll stay a plain pillow :("

 );}});
