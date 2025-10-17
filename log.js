 function login() {
      const correctCode = "08033552399";
      const userCode = document.getElementById("codeInput").value;
      const message = document.getElementById("message");

      if (userCode === correctCode) {
        message.style.color = "green";
        message.textContent = "✅ Login successful!";
         window.location.href = "home.html";
      } else {
        message.style.color = "red";
        message.textContent = "❌ Invalid code!";
         message.textContent = "Incorrect code. Try again.";
      }
    }
  
