document.getElementById('loginForm').addEventListener('submit', function(event){
    event.preventDefault();

    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const formMessage = document.getElementById('formMessage');

    emailInput.classList.remove('error');
    passwordInput.classList.remove('error');
    emailError.textContent = '';
    passwordError.textContent = '';
    formMessage.className = 'formMessage';
    formMessage.textContent = '';

    let isValid = true;

    const emailValue = emailInput.value.trim();
    if(emailValue === ''){
        emailInput.classList.add('error');
        emailError.textContent = 'Email is required.';
        isValid = false;
    }
    else if(!isValidEmail(emailValue)){
        emailInput.classList.add('error');
        emailError.textContent = 'Enter a valid email.';
        isValid = false;
    }

    const passwordValue = passwordInput.value.trim();
    if(passwordValue === ''){
        passwordInput.classList.add('error');
        passwordError.textContent = 'Password is required.';
        isValid = false;
    }
    else if(passwordValue.length < 6){
        passwordInput.classList.add('error');
        passwordError.textContent = "At least 6 characters for the password.";
        isValid = false;
    }

    if(isValid){
        formMessage.classList.add('success');
        formMessage.textContent = 'Login successful!';

        emailInput.value = '';
        passwordInput.value = '';
    }
});

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}