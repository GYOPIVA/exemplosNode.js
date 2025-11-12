const fs = require("fs");

fs.readFile("myfile.txt","utf8",(err,data)=>{
    if(err){
        console.error("Erro para ler o arquivo" + err);
        return;
    }
    console.log("O conteudo do arquivo é: " + data);
});

console.log("Abrindo arquivo...")/*  (Isso roda primeiro!) */