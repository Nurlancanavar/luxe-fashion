document.getElementById('newsletterForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const email = document.getElementById('email').value.trim();
  const feedback = document.getElementById('formFeedback');
  
  if (!email) {
    showMsg("Please enter your email", "#ff6b6b");
  } else if (!/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email)) {
    showMsg("Please enter a valid email", "#ff6b6b");
  } else {
    showMsg("Thank you! 15% discount sent!", "#90ee90");
    document.getElementById('email').value = '';
    setTimeout(() => feedback.classList.add('opacity-0'), 4000);
  }
  
  function showMsg(text, color) {
    feedback.textContent = text;
    feedback.style.color = color;
    feedback.classList.remove('opacity-0');
  }
});