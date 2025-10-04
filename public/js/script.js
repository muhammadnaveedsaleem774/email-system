document.addEventListener('DOMContentLoaded', function() {
  // Tab functionality
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');
  
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from all buttons and panes
      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanes.forEach(p => p.classList.remove('active'));
      
      // Add active class to current button and corresponding pane
      btn.classList.add('active');
      document.getElementById(btn.dataset.tab).classList.add('active');
      
      // Hide result
      document.getElementById('result').style.display = 'none';
    });
  });
  
  // Form submission handlers
  const confirmationForm = document.getElementById('confirmationForm');
  const welcomeForm = document.getElementById('welcomeForm');
  const resetForm = document.getElementById('resetForm');
  const verifyForm = document.getElementById('verifyForm');
  const resultDiv = document.getElementById('result');
  
  // Helper function to display result
  const displayResult = (success, message) => {
    resultDiv.textContent = message;
    resultDiv.className = 'result ' + (success ? 'success' : 'error');
    resultDiv.style.display = 'block';
  };
  
  // Helper function to handle form submission
  const handleSubmit = async (form, endpoint) => {
    try {
      const formData = new FormData(form);
      const data = {};
      formData.forEach((value, key) => data[key] = value);
      
      const response = await fetch(`/api/${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      });
      
      const result = await response.json();
      
      if (result.success) {
        displayResult(true, result.message);
        form.reset();
      } else {
        displayResult(false, result.message || 'An error occurred');
      }
    } catch (error) {
      console.error('Error:', error);
      displayResult(false, 'An error occurred while processing your request');
    }
  };
  
  // Confirmation email form
  confirmationForm.addEventListener('submit', (e) => {
    e.preventDefault();
    handleSubmit(confirmationForm, 'send-confirmation');
  });
  
  // Welcome email form
  welcomeForm.addEventListener('submit', (e) => {
    e.preventDefault();
    handleSubmit(welcomeForm, 'send-welcome');
  });
  
  // Password reset email form
  resetForm.addEventListener('submit', (e) => {
    e.preventDefault();
    handleSubmit(resetForm, 'send-password-reset');
  });
  
  // Verify OTP form
  verifyForm.addEventListener('submit', (e) => {
    e.preventDefault();
    handleSubmit(verifyForm, 'verify-otp');
  });
});