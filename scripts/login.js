const loginForm = document.getElementById('login-form');
const usernameInput = document.getElementById('username-input');
const passwordInput = document.getElementById('password-input');
const validationResult = document.getElementById('validation-result');

const defaultUsername = 'student';
const defaultPassword = '12345';

function setValidationMessage(message, type) {
  validationResult.textContent = message;
  validationResult.classList.remove('error', 'success');

  if (type) {
    validationResult.classList.add(type);
  }
}

loginForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const username = usernameInput.value.trim();
  const password = passwordInput.value;

  if (!username && !password) {
    setValidationMessage('Please enter your credentials', 'error');
    return;
  }

  if (!username) {
    setValidationMessage('Enter username', 'error');
    return;
  }

  if (!password.trim()) {
    setValidationMessage('Enter password', 'error');
    return;
  }

  if (username !== defaultUsername || password !== defaultPassword) {
    setValidationMessage('Invalid username or password', 'error');
    passwordInput.value = '';
    return;
  }
  
  setValidationMessage('Successfully logged in. Proceed to the Dashboard', 'success');
  usernameInput.value = '';
  passwordInput.value = '';
});