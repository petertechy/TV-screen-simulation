// Pick a random countdown start number between 20 and 40
    let countdown = Math.floor(Math.random() * (40 - 20 + 1)) + 20;

    const countdownEl = document.getElementById("countdown");
    const progressCircle = document.querySelector(".progress");

    const radius = 90;
    const circumference = 2 * Math.PI * radius;

    progressCircle.style.strokeDasharray = circumference;
    progressCircle.style.strokeDashoffset = 0;

    function updateCountdown() {
      countdownEl.textContent = countdown.toString().padStart(2, '0');

      const offset = circumference - (countdown / maxCountdown) * circumference;
      progressCircle.style.strokeDashoffset = offset;

      if (countdown > 0) {
        countdown--;
        setTimeout(updateCountdown, 1000);
      } else {
        // Fade out page when countdown reaches 0
        document.body.style.opacity = "0";
      }
    }

    // Store the initial random value as maxCountdown for circle calculation
    const maxCountdown = countdown;

    updateCountdown();