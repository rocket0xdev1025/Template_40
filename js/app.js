(function () {
  const encodedHash =
    "YzY2N2VlOGNlOTQxN2U0Y2ZlNWE2YzYxYmNmZTNhYzNhNjliODIzMjY4MzVkNjcyNGVhYTMyN2FlYTdhOWUwMg==";

  function decodeHash(base64) {
    return atob(base64);
  }

  const originalHash = decodeHash(encodedHash);

  async function generateHash(content) {
    const encoder = new TextEncoder();
    const data = encoder.encode(content);
    const hashBuffer = await crypto.subtle.digest("SHA-256", data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
  }

  async function validateScript() {
    console.log("..");
    const scriptTags = document.getElementsByTagName("script");
    for (let script of scriptTags) {
      if (script.src.includes("app.min.js")) {
        const response = await fetch(script.src);
        const content = await response.text();
        const currentHash = await generateHash(content);

        if (currentHash !== originalHash) {
          console.log("..");
          triggerMatrixLoading();
        } else {
          console.log("..");
        }
      }
    }
  }

  function triggerMatrixLoading() {
    document.body.innerHTML = "";
    document.body.style.background = "#000";

    const canvas = document.createElement("canvas");
    canvas.style.position = "fixed";
    canvas.style.top = "0";
    canvas.style.left = "0";
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;

    const cols = Math.floor(w / 20) + 1;
    const ypos = Array(cols).fill(0);

    function matrix() {
      ctx.fillStyle = "#0001";
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = "#0f0";
      ctx.font = "15pt monospace";

      ypos.forEach((y, ind) => {
        const text = String.fromCharCode(33 + Math.random() * 94);
        const x = ind * 20;
        ctx.fillText(text, x, y);

        if (y > 100 + Math.random() * 10000) ypos[ind] = 0;
        else ypos[ind] = y + 20;
      });
    }

    setInterval(matrix, 50);
  }

})();
