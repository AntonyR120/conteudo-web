function contador(){
    let input_inicial = document.getElementById('inicial')
    let input_final = document.getElementById('final')


    let valor_inicial = parseInt(input_inicial.value)
    let valor_final = parseInt(input_final.value)

    if(!valor_inicial || !valor_final){
        alert("Valores inválidos, tente novamente")
        return;
    }

    alert(`Contando de ${valor_inicial} até ${valor_final}`)

    let ordem = valor_inicial>valor_final ? -1 : 1

    let valores = geraValoresIntervalos(valor_inicial,valor_final,ordem)

    alert(`Os valores são ${valores}`)

    renderizaLista(valores)

}

function geraValoresIntervalos(inicio,fim,ordem){
    let lista = []
    let finalizou = false;
    let contador = inicio;

    while(!finalizou){
        lista.push(contador)
        contador = contador + ordem
        if(ordem > 0){
            finalizou = contador > fim;
        }else{
            finalizou = contador < fim;
        }
    }
    
    return lista;
}

function renderizaLista(lista){
    let grelha = document.getElementById('lista')
    let elementos = ''
   lista.forEach(numero=>{
        elementos = elementos + `<div>${numero}</div>`
   })
   grelha.innerHTML = elementos;
}
