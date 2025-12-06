let generate_btn = document.getElementById("generator");
let input = document.getElementById("password");
generate_btn.addEventListener("click",generatePassword);


function generatePassword(){
    let password = "";
    let charc = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!#$%&'()*+,-./:;<=>?@[\]^_{|}~`";
    let length = 7;
    for(let i=1; i<length; i++){
        let randomIndex = Math.floor(Math.random()*charc.length);
        password += charc.charAt(randomIndex);
        input.value = password;
        
    }
}