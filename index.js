
let allUserInfo = [];
// Registration controls

let regFrom = document.querySelector(".reg-form");
let allInput = regFrom.querySelectorAll("input");
let regBtn = regFrom.querySelector("button");
// console.log(allInput);

// Login controls
let loginForm = document.querySelector(".login-form");
let loginInput = loginForm.querySelectorAll("input");
let loginBtn = loginForm.querySelector("button");
// console.log(loginInput);


// Local storage controls
if (localStorage.getItem("allUserInfo") != null) {
    allUserInfo = JSON.parse(localStorage.getItem("allUserInfo"));
}
console.log(allUserInfo);

// Registration form submit event
regFrom.onsubmit = (e) => {
    e.preventDefault();

    // let data={
    //     fullName: allInput[0].value,
    //     hotelName: allInput[1].value,
    //     noOfRooms: allInput[2].value,
    //     mobile: allInput[3].value,
    //     email: allInput[4].value,
    //     password: allInput[5].value
    // };
    let checkEmail = allUserInfo.find((data) => {
        return data.email == allInput[4].value;
    });
    if (checkEmail == undefined) {
        let data = {};
        for (let el of allInput) {
            let key = el.name;
            data[key] = el.value;
        }
        regBtn.innerText = "Please Wait...";
        setTimeout(() => {
            regBtn.innerText = "Register";
            allUserInfo.push(data);
            console.log(allUserInfo);
            localStorage.setItem("allUserInfo", JSON.stringify(allUserInfo));
            Swal.fire({
                title: "Good job!",
                text: "Registration Success!",
                icon: "success"
            });
        }, 2000);
    }
    else {
        Swal.fire({
            title: "Oops!",
            text: "Email already exists!",
            icon: "error"
        });
    }


}

// login form 

loginForm.onsubmit = (e) => {

    e.preventDefault();
    if (loginInput[0].value != "") {
        if (loginInput[1].value != "") {

            //check email
            let checkEmail = allUserInfo.find((data) => {
                return data.email == loginInput[0].value;
            });
            // console.log(checkEmail);

            if (checkEmail != undefined) {
                // password match
                if (checkEmail.password == loginInput[1].value) {
                  loginBtn.innerText = "Please wait.....";
                  setTimeout(() => {
                    loginBtn.innerText = "Login";
                    //   alert("login success");
                    window.location ="/profile.html";
                    checkEmail.password = null;
                    sessionStorage.setItem("__gyan__",JSON.stringify(checkEmail));
                    
                  }, 2000);
                }
                else {
                    Swal.fire({
                        title: "warning!",
                        text: "wrong password !",
                        icon: "warning"
                    });
                }
            }
            else {
                Swal.fire({
                    title: "Oops!",
                    text: " wrong email !",
                    icon: "warning"
                });
            }

        }
        else {
            Swal.fire({
                title: "Oops!",
                text: "password is empty!",
                icon: "warning"
            });
        }
    }
    else {
        Swal.fire({
            title: "Oops!",
            text: "Email empty!",
            icon: "warning"
        });
    }


}





