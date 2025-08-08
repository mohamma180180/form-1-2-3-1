const inputBox = document.querySelectorAll('.form-input-icon input');
const nameErrorMessage = document.querySelectorAll('.name-error');
const nextButton = document.querySelector('.btn-next-step');
const btnPrevStep = document.querySelector('.btn-prev-step');
const shopTemplate = document.querySelector('.shop-template');
const stepAccount = document.querySelector('.form-step-account');
const stepPersonal = document.querySelector('.form-step-personal');
const eyeOpenIcon = document.querySelectorAll('.icon-eye-open');
const eyeClosedIcon = document.querySelectorAll('.icon-eye-closed');

const stepLines = document.querySelectorAll('.step-line');
const stepNumbers = document.querySelectorAll('.step-number');
const formTitles = document.querySelector('.form-side h1');

const regex = /^[a-zA-Z\u0600-\u06FF \-']*$/;
const mobileRegex = /^09\d{9}$/;
const emailRegex = /^$|^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

const nextButtonHTML = `
    مرحله بعد
    <svg fill="#fff" height="20px" width="20px" version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 330 330" xml:space="preserve" transform="matrix(-1, 0, 0, 1, 0, 0)">
        <g id="SVGRepo_iconCarrier"> <path id="XMLID_27_" d="M15,180h263.787l-49.394,49.394c-5.858,5.857-5.858,15.355,0,21.213C232.322,253.535,236.161,255,240,255 s7.678-1.465,10.606-4.394l75-75c5.858-5.857,5.858-15.355,0-21.213l-75-75c-5.857-5.857-15.355-5.857-21.213,0 c-5.858,5.857-5.858,15.355,0,21.213L278.787,150H15c-8.284,0-15,6.716-15,15S6.716,180,15,180z"/> </g>
    </svg>
`;

let currentStep = 1;

function validateInput(index) {
    const value = inputBox[index].value.trim();

    if (currentStep === 1) {
        if (value === '') {
            nameErrorMessage[index].style.display = 'none';
            inputBox[index].style.color = '#000';
            return;
        }

        if (!regex.test(value)) {
            inputBox[index].style.color = 'red';
            nameErrorMessage[index].style.display = 'block';
        } else {
            inputBox[index].style.color = '#000';
            nameErrorMessage[index].style.display = 'none';
        }
    } else {
        // در مرحله دوم هیچ رنگ قرمزی برای این فیلدها نذار
        inputBox[index].style.color = '#000';
        nameErrorMessage[index].style.display = 'none';
    }
}

function validateInputmobile() {
    // فقط اگر مرحله اول بود، اعتبارسنجی موبایل انجام بشه
    if (currentStep !== 1) return;

    const valueMobile = inputBox[2].value.trim();

    // اگر خالیه
    if (valueMobile === '') {
        nameErrorMessage[2].style.display = 'none';
        inputBox[2].style.color = '#000';
        return;
    }

    // اگر حروف یا کاراکتر غیر عدد وارد شده
    if (!/^\d*$/.test(valueMobile)) {
        inputBox[2].style.color = 'red';
        nameErrorMessage[2].style.display = 'block';
        nameErrorMessage[2].innerText = 'فقط ارقام مجاز هستند';
        return;
    }

    // اگر با 09 شروع نشده ولی مقداری وارد شده
    if (valueMobile.length >= 2 && !valueMobile.startsWith('09')) {
        inputBox[2].style.color = 'red';
        nameErrorMessage[2].style.display = 'block';
        nameErrorMessage[2].innerText = 'شماره موبایل باید با 09 شروع شود';
        return;
    }

    // اگر فقط یک رقم یا "0" وارد شده باشه
    if (valueMobile === '0') {
        nameErrorMessage[2].style.display = 'none';
        inputBox[2].style.color = '#000';
        return;
    }

    // اگر کمتر از 11 رقمه ولی فرمت تا اینجا مشکلی نداره
    if (valueMobile.length < 11) {
        nameErrorMessage[2].style.display = 'none';
        inputBox[2].style.color = '#000';
        return;
    }

    // بررسی کامل اعتبار شماره
    if (mobileRegex.test(valueMobile)) {
        inputBox[2].style.color = '#000';
        nameErrorMessage[2].style.display = 'none';
    } else {
        inputBox[2].style.color = 'red';
        nameErrorMessage[2].style.display = 'block';
        nameErrorMessage[2].innerText = 'شماره موبایل معتبر نیست';
    }
}

function toggleRule(id, isValid) {
    const element = document.getElementById(id);
    if (isValid) {
        element.classList.add('valid-rule');
    } else {
        element.classList.remove('valid-rule');
    }
}

function checkRepeatPassword() {
    const password = inputBox[4].value;
    const repeatPassword = inputBox[5].value;

    const hasLength = password.length >= 8;
    const hasUpper = /[A-Z]/.test(password);
    const hasLower = /[a-z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasSpecial = /[!@#$%^&*]/.test(password);

    const allValid = hasLength && hasUpper && hasLower && hasNumber && hasSpecial;


    if (allValid && repeatPassword !== "") {
        if (password !== repeatPassword) {
            nameErrorMessage[5].style.display = 'block';
        } else {
            nameErrorMessage[5].style.display = 'none';
        }
    } else {
        nameErrorMessage[5].style.display = 'none';
    }
}

function setupInputValidation() {
    const events = ['input', 'keyup', 'change'];

    [
        { index: 0, validator: () => validateInput(0) },
        { index: 1, validator: () => validateInput(1) },
        { index: 2, validator: () => validateInputmobile() }
    ].forEach(({ index, validator }) => {
        events.forEach(event => {
            inputBox[index].addEventListener(event, () => {
                validator();
                checkAllInputsValid();
            });
        });
    });

    // فیلد پسورد (index 4)
    const passwordInput = inputBox[4];

    const validatePasswordRules = () => {
        const password = passwordInput.value;

        const hasLength = password.length >= 8;
        const hasUpper = /[A-Z]/.test(password);
        const hasLower = /[a-z]/.test(password);
        const hasNumber = /\d/.test(password);
        const hasSpecial = /[!@#$%^&*]/.test(password);

        toggleRule('rule-length', hasLength);
        toggleRule('rule-uppercase', hasUpper);
        toggleRule('rule-lowercase', hasLower);
        toggleRule('rule-number', hasNumber);
        toggleRule('rule-special', hasSpecial);
    };

    events.forEach(event => {
        passwordInput.addEventListener(event, () => {
            validatePasswordRules();
            checkAllInputsValid();
            checkRepeatPassword();
        });
    });

    // بررسی تکرار رمز عبور (index 5)
    const repeatPasswordInput = inputBox[5];
    events.forEach(event => {
        repeatPasswordInput.addEventListener(event, () => {
            checkRepeatPassword();
            checkAllInputsValid(); // ✅ اضافه شد
        });
    });

    // بررسی فیلد ایمیل (index 3)
    const emailInput = inputBox[3];
    events.forEach(event => {
        emailInput.addEventListener(event, () => {
            checkAllInputsValid(); // ✅ اضافه شد
        });
    });
}

setupInputValidation();

inputBox.forEach(function (item) {
    item.addEventListener('focus', function () {
        item.parentElement.style.boxShadow = '0 0 4px 2px #fb8c00';
    });
    item.addEventListener('blur', function () {
        item.parentElement.style.boxShadow = 'none';
    });
});

function togglePasswordVisibility(event) {
    const eyeToggle = event.target.closest('.eye-toggle-icon');
    if (!eyeToggle) return;

    const input = eyeToggle.parentElement.querySelector('input[type="password"], input[type="text"]');
    if (!input) return;

    const openIcon = eyeToggle.querySelector('.icon-eye-open');
    const closedIcon = eyeToggle.querySelector('.icon-eye-closed');

    const isPassword = input.type === 'password';
    input.type = isPassword ? 'text' : 'password';

    if (openIcon) openIcon.style.display = isPassword ? 'none' : 'block';
    if (closedIcon) closedIcon.style.display = isPassword ? 'block' : 'none';
}
function activateAccountStep(){
    document.body.style.padding = '1.7rem 0';
    nextButton.disabled = true;
    nextButton.style.opacity = "0.5";

    formTitles.innerHTML = 'اطلاعات کاربری';

    stepAccount.classList.add('active-step');
    stepPersonal.classList.remove('active-step');
    btnPrevStep.style.display = 'block';

    stepNumbers[0].classList.add('active');
    stepLines[0].classList.add('fill');
}
function setupValidation(index, regex) {
    inputBox[index].addEventListener('blur', function() {
        if (regex.test(inputBox[index].value)) {
            nameErrorMessage[index].style.display = 'none';
            inputBox[index].style.color = '#000';
        } else {
            nameErrorMessage[index].style.display = 'block';
            inputBox[index].style.color = 'red';
        }
    });

    inputBox[index].addEventListener('focus', function() {
        nameErrorMessage[index].style.display = 'none';
        inputBox[index].style.color = '#000';
    });
}
function fillSummary() {
    document.getElementById('summary-name').textContent = inputBox[0].value.trim();
    document.getElementById('summary-family').textContent = inputBox[1].value.trim();
    document.getElementById('summary-mobile').textContent = inputBox[2].value.trim();
    document.getElementById('summary-email').textContent = inputBox[3].value.trim();
}
nextButton.addEventListener('click', function (e) {

    if (currentStep !== 3) {
        e.preventDefault();
    }

    if (nextButton.disabled) {
        return;
    }
    if (currentStep === 1) {
        currentStep = 2;

        activateAccountStep();
        setupValidation(3, emailRegex);
        checkAllInputsValid();

        nextButton.setAttribute('type', 'button');
        nextButton.removeAttribute('form');
    }

    else if (currentStep === 2) {
        currentStep = 3;

        document.querySelector('.register-confirmation').classList.add('active-step');
        stepAccount.classList.remove('active-step');

        stepNumbers[1].classList.add('active');
        stepLines[1].classList.add('fill');

        formTitles.innerHTML = 'تأیید نهایی اطلاعات';

        shopTemplate.innerHTML = 'ثبت نام';

        nextButton.setAttribute('type', 'submit');
        nextButton.setAttribute('form', 'final-form');

        btnPrevStep.style.display = 'block';
        fillSummary();
    }
});

btnPrevStep.addEventListener('click', function () {
    if (currentStep === 2) {
        currentStep = 1;

        nextButton.disabled = false;
        nextButton.style.opacity = "1";

        formTitles.innerHTML = 'اطلاعات شخصی';

        stepAccount.classList.remove('active-step');
        stepPersonal.classList.add('active-step');

        stepNumbers[0].classList.remove('active');
        stepLines[0].classList.remove('fill');

        nextButton.setAttribute('type', 'button');
        nextButton.removeAttribute('form');

        btnPrevStep.style.display = 'none';
    }

    else if (currentStep === 3) {
        currentStep = 2;

        // برگشت از مرحله ۳ به مرحله ۲
        document.querySelector('.register-confirmation').classList.remove('active-step');
        stepAccount.classList.add('active-step');

        formTitles.innerHTML = 'اطلاعات کاربری';

        nextButton.disabled = false;
        nextButton.style.opacity = "1";
        nextButton.style.cursor = "pointer";

        shopTemplate.innerHTML = nextButtonHTML;

        nextButton.setAttribute('type', 'button');
        nextButton.removeAttribute('form');

        stepNumbers[1].classList.remove('active');
        stepLines[1].classList.remove('fill');

        btnPrevStep.style.display = 'block';
    }
});

document.addEventListener('click', togglePasswordVisibility);

function checkAllInputsValid() {
    if (currentStep === 1) {
        const name = inputBox[0].value.trim();
        const family = inputBox[1].value.trim();
        const mobile = inputBox[2].value.trim();

        const nameValid = name !== '' && regex.test(name);
        const familyValid = family !== '' && regex.test(family);
        const mobileValid = mobileRegex.test(mobile);

        if (nameValid && familyValid && mobileValid) {
            nextButton.disabled = false;
            nextButton.style.opacity = "1";
        } else {
            nextButton.disabled = true;
            nextButton.style.opacity = "0.5";
        }
    } 
    
    else if (currentStep === 2) {
        const email = inputBox[3].value.trim();
        const pass = inputBox[4].value.trim();
        const confirm = inputBox[5].value.trim();

        const isEmailValid = emailRegex.test(email);
        const hasLength = pass.length >= 8;
        const hasUpper = /[A-Z]/.test(pass);
        const hasLower = /[a-z]/.test(pass);
        const hasNumber = /\d/.test(pass);
        const hasSpecial = /[!@#$%^&*]/.test(pass);
        const isMatch = pass === confirm;

        const isPassValid = hasLength && hasUpper && hasLower && hasNumber && hasSpecial;

        if (email === "") {
            // اگر ایمیل خالیه، نه خطا بده نه دکمه رو فعال کن
            nextButton.disabled = true;
            nextButton.style.opacity = "0.5";
        } else if (isEmailValid && isPassValid && isMatch) {
            nextButton.disabled = false;
            nextButton.style.opacity = "1";
            nextButton.style.cursor = "pointer";
        } else {
            nextButton.disabled = true;
            nextButton.style.opacity = "0.5";
        }
    }
}