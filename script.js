const estadoSelect = document.getElementById('estado');
const cidadeSelect = document.getElementById('cidade');

function atualizarOpcoesCidade(opcoes, mensagemPadrao) {
    cidadeSelect.replaceChildren();

    const primeiraOpcao = document.createElement('option');
    primeiraOpcao.value = '';
    primeiraOpcao.textContent = mensagemPadrao;
    primeiraOpcao.selected = true;
    primeiraOpcao.disabled = true;
    cidadeSelect.appendChild(primeiraOpcao);

    opcoes.forEach((opcao) => {
        const item = document.createElement('option');
        item.value = opcao;
        item.textContent = opcao;
        cidadeSelect.appendChild(item);
    });

    cidadeSelect.disabled = opcoes.length === 0;
}

estadoSelect.addEventListener('change', async () => {
    const estado = estadoSelect.value;

    if (!estado) {
        atualizarOpcoesCidade([], 'Selecione primeiro um estado');
        return;
    }

    atualizarOpcoesCidade([], 'Carregando cidades...');

    try {
        const resposta = await fetch(`https://servicodados.ibge.gov.br/api/v1/localidades/estados/${estado}/municipios`);

        if (!resposta.ok) {
            throw new Error('Não foi possível carregar as cidades');
        }

        const cidades = await resposta.json();
        atualizarOpcoesCidade(
            cidades.map((cidade) => cidade.nome).sort((a, b) => a.localeCompare(b, 'pt-BR')),
            'Selecione uma cidade'
        );
    } catch (erro) {
        atualizarOpcoesCidade([], 'Não foi possível carregar as cidades');
    }
});

const prospectForm = document.getElementById('prospect-form');

prospectForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const submitButton = prospectForm.querySelector('button[type="submit"]');
    let formData = new FormData(prospectForm);
    formData = Object.fromEntries(formData);

    submitButton.disabled = true;

    try {
        // Substituir URL pela responsável por enviar dados para CRM.
        const res = await fetch('url-api', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
        });

        if(!res.ok){
            throw new Error('Não foi possível enviar as informações');
        }

        prospectForm.reset();
        alert("Formulário recebido com sucesso! Em breve entraremos em contato.")
        atualizarOpcoesCidade([], 'Selecione primeiro um estado');
    } catch (erro) {
        console.error(erro);
    } finally {
        submitButton.disabled = false;
    }
});