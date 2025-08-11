const meuInput = document.querySelector('.meuInput');
const btnAdd = document.querySelector('.btnAdd');
const listaTarefas = document.querySelector('.listaTarefas');

function criarLi() {
    return document.createElement('li');
}

meuInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
    if (!meuInput.value) return;
        criarTarefa(meuInput.value);
    }
});

function limparInput() {
    meuInput.value = '';
    meuInput.focus();
}

function criarBtnApagar(li) {
    const botao = document.createElement('button');
    botao.innerText = 'Apagar';
    botao.className = 'apagar';
    botao.title = 'Apagar esta tarefa';
    li.appendChild(botao);
}

function criarBtnConcluir(li) {
    const botao = document.createElement('button');
    botao.innerText = 'Concluir';
    botao.className = 'concluir';
    botao.title = 'Marcar como concluída';
    li.appendChild(botao);
}

function criarTarefa(textoInput) {
    const li = criarLi();

  // span para o texto da tarefa (não mexa no innerText do li)
    const span = document.createElement('span');
    span.innerText = textoInput;
    li.appendChild(span);

  // adiciona botões
    criarBtnConcluir(li);
    criarBtnApagar(li);

    listaTarefas.appendChild(li);
    limparInput();
}

btnAdd.addEventListener('click', () => {
    if (!meuInput.value) return;
    criarTarefa(meuInput.value);
});

document.addEventListener('click', (e) => {
    const el = e.target;

    if (el.classList.contains('apagar')) {
        el.parentElement.remove();
        return;
    }

    if (el.classList.contains('concluir')) {
        el.parentElement.style.textDecoration = 'line-through';
        el.parentElement.style.color = 'gray';}
});