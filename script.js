let kaverit = [];

function paivitaLista() {

    let lista = document.getElementById("lista");
    lista.innerHTML = "";

    for (let i = 0; i < kaverit.length; i++) {

        let li = document.createElement("li");
        li.textContent = kaverit[i];
        lista.appendChild(li);

    }
}

function lisaaKaveri() {

    let nimi = document.getElementById("nimi").value;
    kaverit.push(nimi);

    paivitaLista();
}

function poistaKaveri() {

    let nimi = document.getElementById("nimi").value;
    let index = kaverit.indexOf(nimi);

    if(index !== -1){
        kaverit.splice(index,1);
    }

    paivitaLista();
}

function jarjestaKaverit(){

    kaverit.sort();
    paivitaLista();

}