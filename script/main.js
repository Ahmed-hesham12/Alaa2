document.addEventListener("DOMContentLoaded", () => {

    const correctPassword = "2962005";

    const passInput = document.getElementById("password");
    const passBtn = document.getElementById("checkPassword");
    const startBtn = document.getElementById("startBtn");
    const msg = document.getElementById("passMessage");

    passBtn.addEventListener("click", () => {

        if(passInput.value === correctPassword){

            msg.innerHTML = "❤️ صح يا قلبي";

            startBtn.disabled = false;

        }else{

            msg.innerHTML = "❌ كلمة السر غلط";

        }

    });

    startBtn.addEventListener("click", () => {

        document.body.style.opacity = "0";

        setTimeout(() => {

            window.location.href = "page2.html";

        },600);

    });

    document.body.style.transition = "0.6s";

});