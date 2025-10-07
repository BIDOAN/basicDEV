function validateForm(event) {
  event.preventDefault(); // Prevent form submission
  let isValid = true;

  //Get the values ​​of the form fields
  const email = document.getElementById("email").value.trim();
  const titleDropdown = document.getElementById("titleDropdown").value;
  const fname = document.getElementById("firstName").value.trim();
  const lname = document.getElementById("lastName").value.trim();
  const mobile = document.getElementById("mobileNumber").value.trim();
  const day = document.getElementById("day").value;
  const month = document.getElementById("month").value;
  const year = document.getElementById("year").value;
  const mailingList = document.getElementById("mailingList").checked;
  const privacyAgreement = document.getElementById("privacyAgreement").checked;

  //Get error message location
  const emailError = document.getElementById("emailError");
  const titleError = document.getElementById("titleError");
  const fnameError = document.getElementById("fnameError");
  const lnameError = document.getElementById("lnameError");
  const mobileError = document.getElementById("mobileError");
  const birthdayError = document.getElementById("birthdayError");
  const privacyAgreementError = document.getElementById(
    "privacyAgreementError"
  );
 //Delete old error messages
  emailError.textContent = "";
  titleError.textContent = "";
  fnameError.textContent = "";
  lnameError.textContent = "";
  mobileError.textContent = "";
  birthdayError.textContent = "";
  privacyAgreementError.textContent = "";
  mailingListError.textContent = "";

  if (email === "") {
    emailError.textContent = "Please enter Email!";
    isValid = false;
  }
  if (fname === "") {
    fnameError.textContent = "Please enter Name!";
    isValid = false;
  }

  if (lname === "") {
    lnameError.textContent = "Please enter Last Name!";
    isValid = false;
  }

  if (mobile === "") {
    mobileError.textContent = "Please enter Mobile Number!";
    isValid = false;
  }

  if (day === "" || month === "" || year === "") {
    birthdayError.textContent = "Please select Date of Birth!";
    isValid = false;
  }
  if(!mailingList) {
    mailingListError.textContent = "Please agree to receive the mailing list!";
    isValid = false;
  }
  if (!privacyAgreement) {
    privacyAgreementError.textContent = "Please agree to the terms!";
    isValid = false;
  }
  if (titleDropdown === "") {
    titleError.textContent = "Please select Title!";
    isValid = false;
  }
if (isValid) {
        //Add CSS class to keep button color
        submitBtn.classList.add('btn-submitted');
        //Disable button to avoid double-clicking
        submitBtn.disabled = true;

    } else {
        submitBtn.classList.remove('btn-submitted');
    }

  return false;
}
function isValidEmail(email) {
  // Regex to check basic email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}
