const GOOGLE_FORM_URL =
"https://docs.google.com/forms/d/e/1FAIpQLSexLprW662DKu1nAN5nrvJtXD3W8ABaS4Yt28YRLepzDnD-iQ/viewform";

const steps = document.querySelectorAll(".step");
const options = document.querySelectorAll(".option");
const progressFill = document.getElementById("progressFill");

let currentStep = 0;

const formData = {
  founderType: "",
  buildingType: "",
  challenge: ""
};

options.forEach(option => {

  option.addEventListener("click", () => {

    const value = option.dataset.value;

    if(currentStep === 0){
      formData.founderType = value;
    }

    if(currentStep === 1){
      formData.buildingType = value;
    }

    if(currentStep === 2){
      formData.challenge = value;
    }

    steps[currentStep].classList.remove("active");

    currentStep++;

    if(currentStep < steps.length){
      steps[currentStep].classList.add("active");

      progressFill.style.width =
      ((currentStep + 1) / 4) * 100 + "%";
    }

  });

});

const submitBtn = document.getElementById("submitBtn");

if(submitBtn){

  submitBtn.addEventListener("click", () => {

    const email =
    document.getElementById("email").value.trim();

    if(!email){
      alert("Please enter your email.");
      return;
    }

    document.getElementById("loading").style.display =
    "block";

    // Save answers locally for now
    localStorage.setItem(
      "auctraWaitlistData",
      JSON.stringify({
        email,
        founderType: formData.founderType,
        buildingType: formData.buildingType,
        challenge: formData.challenge
      })
    );

    // Open Google Form
    window.open(GOOGLE_FORM_URL, "_blank");

    // Redirect to success page after 2 seconds
    setTimeout(() => {
      window.location.href = "success.html";
    }, 2000);

  });

}

/* Landing page stats */

const foundersCount =
document.getElementById("foundersCount");

const countriesCount =
document.getElementById("countriesCount");

const codesCount =
document.getElementById("codesCount");

if(foundersCount){
  foundersCount.textContent = "0";
}

if(countriesCount){
  countriesCount.textContent = "0";
}

if(codesCount){
  codesCount.textContent = "0";
}