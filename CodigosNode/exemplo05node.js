// importar o módulo fs file system


// inicializando módulo
const fs = require('fs')

console.log("iniciando nosso script...")

const mensagem = "Log do dia: o usuário acessou o sistema: " + Date()

fs.writeFileSync("log.txt",mensagem)

try {
    fs.writeFileSync('log.txt', mensagem)
    console.log('Arquivo "log.txt" escrito com sucesso! Modo Sincrono')
} catch (error) {
    console.error("Ops!, ocorreu um erro ao escrever o arquivo", error)
}

console.log("Script finalizado!")
