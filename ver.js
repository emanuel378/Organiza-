  function mostrar() {
      let lista = JSON.parse(localStorage.getItem('tarefas')) || [];
      let container = document.getElementById('listatarefas');
      container.innerHTML = "";


      if (lista.length === 0) {
        container.innerHTML = '<p>Não tem nenhuma tarefa!</p>';
        return;
      }

      lista.forEach((tarefa, index) => {
        let prazoTxt = tarefa.pra === "lp" ? "Longo prazo" : 
                       tarefa.pra === "cp" ? "Curto prazo" : "Não definido";
                       
        let statusTxt = tarefa.statu === "adm" ? "Em andamento" : 
                        tarefa.statu === "clc" ? "Concluída" : "Não definido";

      
        let card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
          <p><strong>Nome:</strong> ${tarefa.nome}</p>
          <p><strong>Categoria:</strong> ${tarefa.cate}</p>
          <p><strong>Prazo:</strong> ${prazoTxt}</p>
          <p><strong>Status:</strong> ${statusTxt}</p>
          <button onclick="removerTarefa(${index})">Remover</button>
        `;
        
        container.appendChild(card);
      });
    }

    function removerTarefa(index) {
      if (confirm("Tem certeza que deseja remover esta tarefa?")) {
        let lista = JSON.parse(localStorage.getItem('tarefas')) || [];
        lista.splice(index, 1);
        localStorage.setItem('tarefas', JSON.stringify(lista));
        mostrar();
      }
    }