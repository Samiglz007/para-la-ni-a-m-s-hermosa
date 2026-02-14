const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");

let scaleSi = 1;
let scaleNo = 1;

if (yesBtn && noBtn) {
    noBtn.addEventListener("click", (e) => {
        const destino = noBtn.parentElement.getAttribute("href");

        // Si el destino es "Pregunta de nuevo.html", es el INDEX. No crece.
        if (destino === "Pregunta de nuevo.html") {
            return; 
        }

        // Si el destino es "Rechazo.html", estamos en la SEGUNDA PÁGINA. CRECE.
        e.preventDefault(); 
        
        scaleSi += 1.00; // El SI crece
        scaleNo -= 0.150; // El NO se encoge

        yesBtn.style.transform = `scale(${scaleSi})`;
        noBtn.style.transform = `scale(${scaleNo})`;

        // Cuando el NO sea muy chiquito, redirigimos
        if (scaleNo <= 0.3) {
            window.location.href = "Rechazo.html";
        }

        if (yesBtn && noBtn) {
            noBtn.addEventListener("click", (e) => {
                const destino = noBtn.parentElement.getAttribute("href");

                // Si el destino es "Pregunta de nuevo.html", es el INDEX. No crece.
                if (deestino === "Pregunta de nuevo.html") {
                    return;
                }

                //Si el destino es "Rechazo2.html", estamos en la TERCERA PÁGINA. CRECE.
                e.preventDefault();

                scaleSi += 1.00; //El SI crece
                scaleNo -=0.70; //El NO se encoge

                yesBtn.style.transform = `scale(${scaleSi})`;
                noBtn.style.transform = `scale(${scaleNo})`;

                //Cuando el No sea muy chiquito, redirigimos
                if (scaleNo <= 0.3) {
                    window.location.href = "Rechazo.html";
                }
            }

            )
        }
    });

    const btnSi = document.getElementById('btnSi');
    const btnNo = document.getElementById('btnNo');
    let fontSizeSi = 5.5; // Tamaño inicial en vh (según tu CSS)

    btnNo.addEventListener('click', () => {
        // Aumentar el tamaño del botón SÍ
        fontSizeSi += 2; 
        btnSi.style.fontSize = fontSizeSi + 'vh';
        btnSi.style.padding = (fontSizeSi * 0.4) + 'vh ' + (fontSizeSi * 1.5) + 'vh';

        // Reducir el botón NO o moverlo (opcional)
        let fontSizeNo = parseFloat(window.getComputedStyle(btnNo).fontSize);
        btnNo.style.fontSize = (fontSizeNo * 0.8) + 'px';
        
        if (fontSizeSi > 50) {
            btnNo.style.display = 'none'; // El botón SÍ ocupa casi toda la pantalla
        }
    });

    btnSi.addEventListener('click', () => {
        alert("¡Sabía que dirías que sí! ❤️");
        // Aquí puedes redirigir a otra página o cambiar el GIF
    });


}
