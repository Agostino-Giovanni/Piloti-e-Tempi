const piloti = [
  "Fernando Alonso",
  "Lando Norris",
  "Lewis Hamilton",
  "Isack Hadjar",
  "Max Verstappen",
  "Carlos Sainz",
  "Kimi Antonelli",
  "Oscar Piastri",
  "Charles Leclerc",
  "Nico Hulkenberg",
  "George Russell"
];

const tempi = [
  80.220,
  78.774,
  78.710,
  79.103,
  78.452,
  79.650,
  78.215,
  79.002,
  78.891,
  79.002,
  78.603
];

function elaboraGara(){
    document.getElementById("Gara").classList.toggle("d-none");
    nPilotiInGara();
    let m=tempoMedio();
    document.getElementById("tMedio").innerText= m.toFixed(3);
    let p=pilotaPiuVeloce();
    document.getElementById("pilotaPiuVeloce").innerText= p;
    
}

function nPilotiInGara(){
    let n=document.getElementById("piloti");
    n.innerText=piloti.length;
}

function tempoMedio(){
    let tmedio=0;
    for(let i=0; i<tempi.length; i++){
        tmedio=tmedio+tempi[i];
    }
    tmedio=tmedio/tempi.length;

    return tmedio
}

function pilotaPiuVeloce(){
    let pilota, tMinore=10000000000, pos;
    for(let i=0; i<piloti.length; i++){
        if(tempi[i]<tMinore){
            pilota=piloti.at(i);
            tMinore=tempi[i];
            pos=i;
        }
    }
    document.getElementById("tempoPiuVeloce").innerText= tMinore.toFixed(3);
    return pilota;
}