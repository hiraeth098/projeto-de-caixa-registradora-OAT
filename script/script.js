/* 
variável para pegar o elemento do input do valor
variável para 


*/

let totalCompra = Number(document.getElementById("valor-total").value)

function adicionarProduto(){

    let nomeProduto = document.getElementById("descricao-produto").value

    if (nomeProduto.trim() === null || nomeProduto.trim() === '') { /* trim() para remover os espaços em branco no começo e fim */
        window.alert("Digite um nome de produto");
        return;
    }

    let valorProduto = Number(document.getElementById("valor-produto").value)
    if (valorProduto <= 0) {
        window.alert("Digite um valor válido")
        return;
    }


    
    let tabela = document.getElementById("tabela-produtos")
    

    totalCompra += valorProduto

    let linha = document.createElement('tr')
    let coluna1 = document.createElement('td')
    let coluna2 = document.createElement('td')

    coluna1.innerHTML = `${nomeProduto}`
    coluna2.innerHTML = `R$: ${valorProduto.toFixed(2).replace('.',',')}`

    linha.appendChild(coluna1)
    linha.appendChild(coluna2)
    tabela.appendChild(linha)

    
    document.getElementById("valor-produto").value = ''
    document.getElementById("descricao-produto").value = ''
    document.getElementById("valor-total").value = totalCompra
}

function calcularTroco() {
    let quantiaDinheiro = Number(document.getElementById("dinheiro").value)

    if (quantiaDinheiro <= 0) {
        window.alert("Você precisar digitar uma quantia válida")
        return;
    }

    troco = quantiaDinheiro - totalCompra


    document.getElementById("dinheiro").value = ''
    document.getElementById("troco").value = troco
}