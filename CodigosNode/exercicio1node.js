const fs = require('fs');
const { userInfo } = require('os');

console.log("Gerando arquivo...");

const mesage = Date() + "\nO usuário acessou um site restrito."
fs.writeFileSync("acesso.txt",mesage);

try {
    fs.writeFileSync("acesso.txt",mesage)
    console.log('O arquivo de acesso "acesso.txt" foi escrito com sucesso! Modo Sincrono')
} catch (error) {
    console.error("Ocorreu um erro!, Tente novamente", error)
}

console.log("Processo finalizado!")