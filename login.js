function validateForm() {
    let user = document.getElementById("email").value.trim();
    let pass = document.getElementById("password").value.trim();

    if (user === "" || pas === ""){
alert("Both fields are required.");
return false;
    }
    
    return true;
}