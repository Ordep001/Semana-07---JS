let nome = prompt("Nome:");

let renda = Number(prompt("Renda:"));
while (isNaN(renda))
    renda = Number(prompt("Digite um número:"));

let qtd = Number(prompt("Quantidade de despesas:"));
while (isNaN(Quantidade))
    qtd = Number(prompt("Digite um número:"));

if (qtd < 1) qtd = 1;
if (qtd > 5) qtd = 5;

let total = 0;

for (let i = 1; i <= qtd; i++) {
    let d = Number(prompt("Despesas " + i + ":"));

    while (isNaN(d))
        d = Number(prompt("Digite um número:"));

    total += d;
}

let sobra = renda - total;
let mensagem;

if (total > renda)
    mensagem = "Atenção! Gastou mais do que ganhou.";
else if (sobra >= renda * 0.3)
    mensagem = "Sobra de qualidade.";
else
    mensagem = "É possível melhorar.";

let r =
`Nome: ${nome}
Renda: R$ ${renda.toFixed(2)}
Despesas: R$ ${total.toFixed(2)}
Sobra: R$ ${sobra.toFixed(2)}
${mensagem}`;

alert(r);
console.log(r);