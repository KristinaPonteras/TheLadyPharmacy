// Local simulation (no DB)
document.addEventListener('DOMContentLoaded', () => {
  // Login form
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('loginEmail').value;
      alert('Login successful! (Local simulation)\\nWelcome, ' + email);
      window.location.href = 'index.html';
    });
  }

  // Signup form
  const signupForm = document.getElementById('signupForm');
  if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('signupName').value;
      alert('Account created! (Local simulation)\\nWelcome, ' + name);
      window.location.href = 'login.html';
    });
  }

  // Forgot form
  const forgotForm = document.getElementById('forgotForm');
  if (forgotForm) {
    forgotForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('forgotEmail').value;
      alert('Password reset link sent to ' + email + ' (Simulation)');
      window.location.href = 'login.html';
    });
  }
});
