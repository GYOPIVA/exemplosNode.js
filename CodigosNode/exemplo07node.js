// importar o módulo fs file system


// inicializando módulo
const fs = require('fs')

console.log("iniciando nosso script...")
const info = [
    "\n======== Dados Cadastrais =======",
    "\nNome: Giovany Piveta",
    "\nAcessou app: Minecraft.exe",
    "\nE-mail: pivetagiovany@gmail.com",
    "\nLinkedin: www.linkedin.com/giovany-piveta",
    "\nGithub: www.github.com/GYOPIVA"
]
const mensagem = "Log do dia: o usuário acessou o sistema: " + Date() + info

fs.writeFileSync("log.txt",mensagem)

try {
    fs.writeFileSync('log.txt', mensagem)
    console.log('Arquivo "log.txt" escrito com sucesso! Modo Sincrono')
} catch (error) {
    console.error("Ops!, ocorreu um erro ao escrever o arquivo", error)
}

console.log("Script finalizado!")
