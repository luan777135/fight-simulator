const canvas = document.querySelector("#game");

if (!canvas) {
  document.body.innerHTML = `
    <h1 style="color:white;background:#171321;padding:30px">
      ERRO: não encontrei o canvas #game.
      <br>Confere a caixa HTML!
    </h1>`;
  throw new Error('Canvas #game não encontrado. Confira o HTML.');
}

const ctx = canvas.getContext("2d");

canvas.width = 960;
canvas.height = 540;

function draw() {
  const bg = ctx.createLinearGradient(0, 0, 0, 540);
  bg.addColorStop(0, "#171426");
  bg.addColorStop(1, "#8b4050");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 960, 540);

  // Ringue
  ctx.fillStyle = "#e6c58c";
  ctx.fillRect(0, 300, 960, 6);
  ctx.fillRect(0, 340, 960, 6);

  // Lutador
  function fighter(x, color, facing) {
    ctx.fillStyle = "#c88c68";
    ctx.beginPath();
    ctx.arc(x, 190, 26, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#24202b";
    ctx.fillRect(x - 22, 157, 44, 10);

    ctx.strokeStyle = "#e5ad80";
    ctx.lineWidth = 18;
    ctx.lineCap = "round";

    ctx.beginPath();
    ctx.moveTo(x - 12, 250);
    ctx.lineTo(x - 25, 310);
    ctx.lineTo(x - 30, 355);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x + 12, 250);
    ctx.lineTo(x + 25, 310);
    ctx.lineTo(x + 32, 355);
    ctx.stroke();

    ctx.fillStyle = color;
    ctx.fillRect(x - 27, 225, 54, 35);

    ctx.fillStyle = "#c88c68";
    ctx.fillRect(x - 23, 190, 46, 45);

    ctx.strokeStyle = "#e5ad80";
    ctx.lineWidth = 14;

    ctx.beginPath();
    ctx.moveTo(x - facing * 15, 200);
    ctx.lineTo(x - facing * 32, 225);
    ctx.lineTo(x - facing * 40, 200);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x + facing * 15, 200);
    ctx.lineTo(x + facing * 35, 185);
    ctx.lineTo(x + facing * 55, 185);
    ctx.stroke();
  }

  fighter(300, "#b8203b", 1);
  fighter(650, "#274eb4", -1);

  ctx.fillStyle = "#fff";
  ctx.font = "bold 30px Arial";
  ctx.textAlign = "center";
  ctx.fillText("MUAY THAI FIGHTER", 480, 60);

  ctx.font = "18px Arial";
  ctx.fillText("TESTE VISUAL — SE VOCÊ ESTÁ VENDO ISSO, FUNCIONOU!", 480, 100);
}

draw();

