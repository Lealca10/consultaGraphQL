let pagina = 1;
const limite = 5;

async function carregarUsuarios() {
  try {
    const resposta = await fetch("https://graphqlzero.almansi.me/api", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        query: `
          {
            users(options: {paginate: {page: ${pagina}, limit: ${limite}}}) {
              data {
                id
                name
                email
                address {
                  city
                }
              }
            }
          }
        `
      })
    });

    if (!resposta.ok) throw new Error("Erro ao consultar API GraphQL");

    const resultado = await resposta.json();
    const usuarios = resultado.data.users.data;

    const corpoTabela = document.getElementById("corpoTabela");
    const tabela = document.getElementById("tabelaUsuarios");

    corpoTabela.innerHTML = "";

    usuarios.forEach(user => {
      corpoTabela.innerHTML += `
        <tr>
          <td>${user.id}</td>
          <td>${user.name}</td>
          <td>${user.email}</td>
          <td>${user.address.city}</td>
        </tr>
      `;
    });

    tabela.style.display = "table";
    document.getElementById("paginador").style.display = "flex";
    document.getElementById("paginaAtual").textContent = pagina;
  } catch (erro) {
    alert("Erro: " + erro.message);
  }
}

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

prevBtn.onclick = () => {
  if (pagina > 1) {
    pagina--;
    carregarUsuarios();
  }
};

nextBtn.onclick = () => {
  pagina++;
  carregarUsuarios();
};
