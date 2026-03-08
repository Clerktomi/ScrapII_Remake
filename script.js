let barels = [
    {id:"brl1",vane:false,lvl:0},
    {id:"brl2",vane:false,lvl:0},
    {id:"brl3",vane:false,lvl:0},
    {id:"brl3",vane:false,lvl:0},
    {id:"brl4",vane:false,lvl:0},
    {id:"brl5",vane:false,lvl:0},
    {id:"brl6",vane:false,lvl:0},
    {id:"brl7",vane:false,lvl:0},
    {id:"brl8",vane:false,lvl:0},
    {id:"brl9",vane:false,lvl:0},
    {id:"brl10",vane:false,lvl:0},
    {id:"brl11",vane:false,lvl:0},
    {id:"brl12",vane:false,lvl:0},
    {id:"brl13",vane:false,lvl:0},
    {id:"brl14",vane:false,lvl:0},
    {id:"brl15",vane:false,lvl:0},
    {id:"brl16",vane:false,lvl:0}
]

function Tolt(){
    let kelle = false;
    for (let i = 0; i < barels.length; i++) {
        if(barels[i].vane == false){
            kelle=true;
        }
        
    }
    return kelle;
}

if(Tolt()){
    for (let i = 0; i < barels.length; i++) {
        setTimeout(() => {
            let ujImg = document.createElement("img");
            ujImg.src = "Pictures/barel1.svg";
            ujImg.className = "w-100"
            document.getElementById(barels[i].id).appendChild(ujImg);
        }, i*1000);
    }
}