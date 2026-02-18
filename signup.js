window.addEventListener("load", () => {
    const percentage = document.querySelector(".percent");
    const bar = document.querySelector(".progress");
    const loadout = document.querySelector(".loader-container");
    const loadin = document.querySelector(".page-content");
    const message = document.createElement("span");

    let progress = 0;
    document.body.style.backgroundColor = "olive";

    const interval = setInterval(() => {
        progress++;

        percentage.textContent = progress + "%";
        bar.style.width = progress + "%";
        loadout.style.display = "block";

        if (progress >= 100) {
            clearInterval(interval);
            console.log("Loading Complete");

            setTimeout(() => {
                loadout.style.display = "none";
                loadin.style.display = "block";
                document.body.style.backgroundColor = "olive";
            }, 500); 
        }
    }, 60);
});


const form = document.getElementById("login").addEventListener("submit", function(e){
    e.preventDefault();

    const myname = document.getElementById("fullname").value.trim();
     const myemail = document.getElementById("email").value.trim();
      const mypassword= document.getElementById("password").value.trim();

      if(myname === "" || myemail==="" || mypassword ===""){
        alert("enter a valid login details");
        return;
      }
      this.submit;
      myname.value==="";
      myemail.value==="";
      mypassword.value==="";
});
