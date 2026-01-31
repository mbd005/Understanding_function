console.log("bayzids");
const userName = document.getElementById("name");
const userEmail = document.getElementById("email");
const userpass = document.getElementById("password");
const nameBtn = document.getElementById("nameBtn");
const emailBtn = document.getElementById("emailBtn");
const passBtn = document.getElementById("passBtn");
const userNameResult = document.querySelector(".userNameResult");
const userEmailResult = document.querySelector(".userEmailResult");
const userPassResult = document.querySelector(".userPassResult");

// second part for improve
function showInputValue(data,showResult,    inputColor) {
    let textResult = data.value;
    showResult.innerText = textResult;
    showResult.style.color =  inputColor;
}
nameBtn.addEventListener("click", ()=>{
    showInputValue(userName,userNameResult,"red" )
});
emailBtn.addEventListener("click",()=>{
    showInputValue(userEmail,userEmailResult,"blue")
});
passBtn.addEventListener("click",()=>{
    showInputValue(userpass,userPassResult,"green")
});


// first part
// function showInputValue(data,showResult) {
//     // let text = .value;
//     showResult.innerText = data;
// }

// nameBtn.addEventListener("click", ()=>{
//     let text = userName.value;
//     showInputValue(text,userNameResult )
// });
// emailBtn.addEventListener("click",()=>{
//     let inputEamil = userEmail.value;
//     showInputValue(inputEamil,userEmailResult)
// });
// passBtn.addEventListener("click",()=>{
//     let inputPass = userpass.value;
//     showInputValue(inputPass,userPassResult)
// });