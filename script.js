document.getElementById("formPersonalidade").addEventListener("submit", function(e) {
    e.preventDefault();

    let total = 0;
    let respostas = 0;
    const selects = document.querySelectorAll("select");
    
    selects.forEach(select => {
        const val = parseInt(select.value);
        if (!isNaN(val)) {
            total += val;
            respostas++;
        }
    });

    const media = (total / respostas).toFixed(2);

    document.getElementById("resumo").innerText = Pontuação média geral: ${media};
    document.getElementById("resultado").style.display = "block";
});