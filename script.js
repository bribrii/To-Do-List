function adicionarTarefa() {
    let conteudoInput = document.querySelector("input").value;

    if (conteudoInput.trim() === '') {
        alert('Oops! Por favor, digite alguma tarefa!');

        document.querySelector("input").value = ""
    } else {
        let li = document.createElement("li");
        li.innerHTML = conteudoInput + '<span onclick="deletarTarefa(this)">❌</span>';

        document.querySelector("ul").appendChild(li);

        document.querySelector("input").value = ""
    }
}

function deletarTarefa(li) {
    li.parentElement.remove()
}