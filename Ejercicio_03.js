let nino_actual = 1;
while (nino_actual < 5){
    let tiene_dulce = prompt(`¿El niño tiene dulce? `)
    if (tiene_dulce == "si"){
        continue
    }
    else {
        alert(`Dulce entregado`)
    }
    nino_actual++;
}