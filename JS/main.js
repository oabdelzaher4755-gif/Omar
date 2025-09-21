//  =================== bg-img =================
 window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const home = document.getElementById('home');
    home.style.backgroundPosition = 'center ' + (scrolled * 0.2) + 'px';
  });

// ================================== counter ==============
let a = document.getElementById("a");
    let count = 1;
    let max = 850;

    let interval = setInterval(() => {
      count++;
      a.textContent = count;

      if (count >= max) {
        clearInterval(interval);
      }
    }, .5);

    let b = document.getElementById("b");
    let coun = 1;
    let mx = 230;

    let intervl = setInterval(() => {
      coun++;
      b.textContent = coun;

      if (coun >= mx) {
        clearInterval(intervl);
      }
    }, 1);

    const c = document.getElementById("c");
    let counte = 1;
    const maax = 9450;

    function fastCount() {
      for (let i = 0; i < 200 && counte <= maax; i++) {
        c.textContent = counte;
        counte++;
      }

      if (counte <= maax) {
        requestAnimationFrame(fastCount);
      }
    }

    requestAnimationFrame(fastCount);

    let d = document.getElementById("d");
    let cunt = 1;
    let m = 780;

    let intrvle = setInterval(() => {
      cunt++;
      d.textContent = cunt;

      if (cunt >= m) {
        clearInterval(intrvle);
      }
    }, .5);

