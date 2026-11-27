const formulario = document.querySelector('.formulario');
const listaProdutos = document.querySelector('#lista-produtos');
const listaComprados = document.querySelector('#lista-comprados');
formulario.reset();
formulario.addEventListener('submit', function(event){
    event.preventDefault();

    const nome = document.querySelector('.campo input[type="text"]').value.trim();
    const quantidade = document.querySelector('.campo input[type="number"]').value;
    const unidade = document.querySelector('#unidade').value;
    let quantidadeAtual = quantidade;
    let unidadeAtual = unidade;

    if (nome === ""){
        return;
    }
    if (quantidade === "" || Number(quantidade) <= 0) {
    return;
}
    const novoItem = document.createElement('li');

    const bolinha = document.createElement('span');
    const detalhes = document.createElement('div');
    const formularioEdicao = document.createElement('div');
    formularioEdicao.className = 'formulario-edicao';
    
    const inputEdicaoNome = document.createElement('input');
    const inputEdicaoQuantidade = document.createElement('input');
    const selectEdicaoUnidade = document.createElement('select');

    inputEdicaoNome.type = 'text';
    inputEdicaoNome.placeholder = 'Nome do produto';

    inputEdicaoQuantidade.type = 'number';
    inputEdicaoQuantidade.min = '0.01';
    inputEdicaoQuantidade.placeholder = 'Quantidade';

    selectEdicaoUnidade.className = 'select-edicao-unidade';
    selectEdicaoUnidade.innerHTML = document.querySelector('#unidade').innerHTML;

    const botaoGuardar = document.createElement('button');
    botaoGuardar.type = 'button';
    botaoGuardar.textContent = 'Guardar';
    botaoGuardar.className = 'botao-guardar';

    formularioEdicao.appendChild(inputEdicaoNome);
    formularioEdicao.appendChild(inputEdicaoQuantidade);
    formularioEdicao.appendChild(selectEdicaoUnidade);
    formularioEdicao.appendChild(botaoGuardar);

    const botaoExcluir = document.createElement('button');
    const botaoEditar = document.createElement('button');

    botaoEditar.textContent = '✏️';
    botaoEditar.type = 'button';
    botaoEditar.className = 'botao-editar';

    botaoEditar.addEventListener('click', function() {
    inputEdicaoNome.value = nomeTexto.textContent;
    inputEdicaoQuantidade.value = quantidadeAtual;
    selectEdicaoUnidade.value = unidadeAtual;

    detalhes.style.display = 'none';
    formularioEdicao.style.display = 'flex';

    novoItem.insertBefore(formularioEdicao, botaoExcluir);
    botaoEditar.style.display = 'none';
});

botaoGuardar.addEventListener('click', function() {
    const novoNome = inputEdicaoNome.value.trim();
    const novaQuantidade = inputEdicaoQuantidade.value;
    const novaUnidade = selectEdicaoUnidade.value;

    if (novoNome === '' || novaQuantidade === '' || Number(novaQuantidade) <= 0) {
        return;
    }

    nomeTexto.textContent = novoNome;
    quantidadeAtual = novaQuantidade;
    unidadeAtual = novaUnidade;

    quantidadeTexto.textContent = `${quantidadeAtual} ${unidadeAtual}`;

    detalhes.style.display = 'flex';
    formularioEdicao.style.display = 'none';
    botaoEditar.style.display = 'inline-block';
});

    

    botaoExcluir.textContent = '🗑';
    botaoExcluir.type = 'button';
    botaoExcluir.className = 'botao-excluir';
    botaoExcluir.addEventListener('click', function() {
    novoItem.remove();
});

    const nomeTexto = document.createElement('strong');
    const quantidadeTexto = document.createElement('small');
    nomeTexto.textContent = nome;
    quantidadeTexto.textContent = `${quantidade} ${unidade}`;

    bolinha.className = 'bolinha';

let concluido = false;

    bolinha.addEventListener('click', function() {
    concluido = !concluido;

    novoItem.classList.toggle('concluido', concluido);

    if (concluido) {
    bolinha.textContent = '✓';
    botaoEditar.style.display = 'none';
    listaComprados.appendChild(novoItem);
    } else {
    bolinha.textContent = '';
    botaoEditar.style.display = 'inline-block';
    listaProdutos.appendChild(novoItem);
    }
});
    detalhes.className = 'detalhes-produto';

   nomeTexto.className = 'nome-produto';
   quantidadeTexto.className = 'quantidade-produto';

   detalhes.appendChild(nomeTexto);
   detalhes.appendChild(quantidadeTexto);

   novoItem.appendChild(bolinha);
   novoItem.appendChild(detalhes);
   novoItem.appendChild(botaoExcluir);
   novoItem.appendChild(botaoEditar);

    const campoNome = document.querySelector('.campo input[type="text"]');
    listaProdutos.appendChild(novoItem);
    formulario.reset();
    campoNome.focus();

});