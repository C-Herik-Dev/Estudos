let listElement = document.querySelector("#app ul");
let inputElement = document.querySelector("#app input");
let buttonElement = document.querySelector("#app button");

let tarefas = [];

function renderTarefas(){
  listElement.innerHTML = '';
  tarefas.map((todo)=> {
    let liTarefa = document.createElement('li');
    let textTarefa = document.createTextNode(todo);

    liTarefa.appendChild(textTarefa);
    listElement.appendChild(liTarefa);

    let linkElement = document.createElement('a');
    linkElement.setAttribute('href', '#');
    let linkText = document.createTextNode('Excluir');
    linkElement.appendChild(linkText);
    liTarefa.appendChild(linkElement);
    let posicao = tarefas.indexOf(todo);

    linkElement.setAttribute("onclick", `deletarTarefa(${posicao})`);
   
  })
}

function addTarefa(){
  if(inputElement.value === ''){
    alert('Por favor, insira uma tarefa!');
    return false;
  }else{
    tarefas.push(inputElement.value);
    inputElement.value = '';
    renderTarefas();
  }
}

function deletarTarefa(item){
  tarefas.splice(item, 1);
  renderTarefas();
}
buttonElement.onclick = addTarefa;