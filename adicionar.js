function adicionar() {
    let nome_tarefa = document.getElementById('tarefa').value;

    if (nome_tarefa == '') {
        alert('Digite o nome da tarefa');
    } else {
        let categoria = document.getElementById('categorias').value;
        let prazo = document.querySelector('input[name="prazo"]:checked')?.value || "Não definido";
        let status = document.querySelector('input[name="status"]:checked')?.value || "Não definido";

        // Objeto tarefa
        let tarefa = {
            nome: nome_tarefa,
            cate: categoria,
            pra: prazo,
            statu: status
        };
        
        let lista = JSON.parse(localStorage.getItem('tarefas')) || [];

      
        lista.push(tarefa);
       
        localStorage.setItem('tarefas', JSON.stringify(lista));

        alert("Tarefa adicionada com sucesso!");

      
        document.getElementById('tarefa').value = "";
        document.querySelectorAll('input[name="prazo"]').forEach(r => r.checked = false);
        document.querySelectorAll('input[name="status"]').forEach(r => r.checked = false);
    }
}