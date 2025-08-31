
document.getElementById('myForm').addEventListener('submit', function(e){
    let fname = document.getElementById('fname').value;
    let lname = document.getElementById('lname').value;
    let email = document.getElementById('mail').value;
    let phone = document.getElementById('phone').value;
    let valid = true;

    if(fname.trim() === "") {
        document.getElementById('fnameError').innerText = "First name required";
        valid = false;
    } else {
        document.getElementById('fnameError').innerText = "";
    }

    if(lname.trim() === "") {
        document.getElementById('lnameError').innerText = "Last name required";
        valid = false;
    } else {
        document.getElementById('lnameError').innerText = "";
    }

    if(email.trim() === "") {
        document.getElementById('mailError').innerText = "Email required";
        valid = false;
    } else {
        document.getElementById('mailError').innerText = "";
    }

    if(phone.trim() === "") {
        document.getElementById('phoneNoError').innerText = "Phone number required";
        valid = false;
    } else {
        document.getElementById('phoneNoError').innerText = "";
    }

    if(!valid) e.preventDefault(); 
});