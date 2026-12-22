// ===== EDITE AQUI =====
const NOME_DA_LOJA = "Minha Adega";
const WHATSAPP = "5551995946612"; // 55 + DDD + número, só dígitos
// Item: ["Nome", "Preço", "img/foto.jpg"]  (a foto é opcional)
const CATEGORIAS = [
 {id:"kits", nome:"Kits", icone:"kit", itens:[
  ["Kit Gin: gin, 4 tônicas e gelo","R$ 59,90"],["Kit Whisky: whisky, 4 energéticos e gelo","R$ 119,90"],["Kit Caipirinha: cachaça, limão, açúcar e gelo","R$ 39,90"],["Kit Churrasco: 12 cervejas, carvão e gelo","R$ 64,90"]]},
 {id:"combos", nome:"Combos", icone:"kit", itens:[
  ["Vodka + 4 energéticos + gelo","R$ 69,90"],["Whisky + 2L de refri + gelo","R$ 109,90"],["12 cervejas + salgadinho","R$ 54,90"],["Espumante + chocolate","R$ 49,90"]]},
 {id:"cervejas", nome:"Cervejas", icone:"caneca", itens:[
  ["Lata 350ml","R$ 4,50"],["Long neck","R$ 7,90"],["Garrafa 600ml","R$ 12,90"],["Fardo com 12","R$ 39,90"]]},
 {id:"vodkas", nome:"Vodkas", icone:"garrafa", itens:[
  ["Smirnoff","R$ 42,90"],["Absolut","R$ 99,90"],["Orloff","R$ 29,90"],["Skyy","R$ 54,90"]]},
 {id:"destilados", nome:"Destilados", icone:"garrafa", itens:[
  ["Whisky","R$ 89,90"],["Gin","R$ 79,90"],["Cachaça","R$ 19,90"],["Tequila","R$ 119,90"],["Rum","R$ 59,90"]]},
 {id:"vinhos", nome:"Vinhos", icone:"taca", itens:[
  ["Tinto seco","R$ 39,90"],["Tinto suave","R$ 32,90"],["Branco","R$ 44,90"],["Rosé","R$ 46,90"]]},
 {id:"espumantes", nome:"Espumantes", icone:"taca", itens:[
  ["Brut","R$ 49,90"],["Moscatel","R$ 54,90"],["Rosé","R$ 52,90"],["Sidra","R$ 19,90"]]},
 {id:"refrigerantes", nome:"Refrigerantes", icone:"lata", itens:[
  ["Coca-Cola 2L","R$ 11,90"],["Guaraná 2L","R$ 9,90"],["Fanta 2L","R$ 10,90"],["Sprite lata","R$ 4,50"]]},
 {id:"gelo", nome:"Gelo", icone:"gelo", itens:[
  ["Gelo 3kg","R$ 8,00"],["Gelo 5kg","R$ 12,00"],["Gelo de coco","R$ 6,00"],["Gelo saborizado","R$ 14,00"]]},
 {id:"doces", nome:"Salgadinhos e doces", icone:"doce", itens:[
  ["Batata chips","R$ 9,90"],["Amendoim","R$ 7,50"],["Chocolate","R$ 6,50"],["Balas","R$ 2,00"],["Chiclete","R$ 3,00"]]},
 {id:"tabacaria", nome:"Tabacaria", icone:"isqueiro", itens:[
  ["Isqueiro","R$ 5,00"],["Seda","R$ 4,00"],["Piteira","R$ 3,50"],["Carvão para narguilé","R$ 29,90"]]},
 {id:"diversos", nome:"Diversos", icone:"sacola", itens:[
  ["Água mineral","R$ 3,00"],["Energético","R$ 10,90"],["Suco","R$ 8,90"],["Carvão 3kg","R$ 24,90"],["Copos descartáveis","R$ 7,90"]]}
];
// ===== FIM DA EDIÇÃO =====

const ICONES = {
 kit:'<path d="M8 26h48v30H8zM6 18h52v8H6zM32 18v38M32 18c-18 0-14-18 0 0 14-18 18 0 0 0"/>',
 caneca:'<path d="M14 20h30v38H14zM44 28h10v20H44M14 20c0-10 10-10 13-5 3-9 17-7 17 5M22 30v18M34 30v18"/>',
 garrafa:'<path d="M27 5h10v12l7 10v32H20V27l7-10zM20 34h24M20 48h24"/>',
 taca:'<path d="M18 7h28c3 18-4 28-14 28S15 25 18 7zM32 35v22M20 58h24M18 19h28"/>',
 lata:'<path d="M20 12h24l3 6v36l-4 5H21l-4-5V18zM17 22h30M17 50h30M28 8h8"/>',
 gelo:'<path d="M32 6v52M10 19l44 26M54 19L10 45M25 9l7 7 7-7M25 55l7-7 7 7"/>',
 doce:'<path d="M20 32a12 12 0 1 0 24 0 12 12 0 1 0-24 0M21 27L7 19v26l14-8M43 27l14-8v26l-14-8"/>',
 isqueiro:'<path d="M18 28h28v30H18zM22 28V18h16v10M32 14c-6-4 0-9 2-11 1 4 7 7-2 11"/>',
 sacola:'<path d="M12 20h40l4 39H8zM22 28V16a10 10 0 0 1 20 0v12"/>'
};

const conteudo = document.getElementById("conteudo");
document.getElementById("titulo").textContent = NOME_DA_LOJA;
document.title = NOME_DA_LOJA;

const imagem = (icone, foto) => `<span class="foto"><svg viewBox="0 0 64 64" aria-hidden="true">${ICONES[icone]}</svg>${foto ? `<img src="${foto}" alt="" onerror="this.remove()">` : ""}</span>`;

// ----- carrinho -----
let carrinho = {};
try { carrinho = JSON.parse(localStorage.getItem("carrinho")) || {}; } catch(e) {}

const dinheiro = v => v.toLocaleString("pt-BR", {style:"currency", currency:"BRL"});
const valor = preco => Number(preco.replace(/[^\d,]/g,"").replace(",", ".")) || 0;

// junta o carrinho com os dados atuais (nome e preço)
function linhas(){
  return Object.entries(carrinho).flatMap(([chave,qtd]) => {
    const [id,nome] = chave.split("|");
    const item = CATEGORIAS.find(c => c.id === id)?.itens.find(i => i[0] === nome);
    return item ? [{chave, nome, qtd, total: valor(item[1]) * qtd}] : [];
  });
}

function salvar(){
  try { localStorage.setItem("carrinho", JSON.stringify(carrinho)); } catch(e) {}
  document.getElementById("contador").textContent = linhas().reduce((s,l) => s + l.qtd, 0);
}

function mudar(chave, n){
  carrinho[chave] = (carrinho[chave] || 0) + n;
  if(carrinho[chave] <= 0) delete carrinho[chave];
  salvar();
}

let endereco = "", pagamento = "";

function enviarPedido(){
  const faltando = [!endereco.trim() && "o endereço", !pagamento && "a forma de pagamento"].filter(Boolean);
  if(faltando.length){
    document.getElementById("aviso").textContent = `Falta preencher ${faltando.join(" e ")}.`;
    return;
  }
  const lista = linhas();
  const total = lista.reduce((s,l) => s + l.total, 0);
  const texto = `Olá! Quero fazer um pedido:\n${lista.map(l => `${l.qtd}x ${l.nome} - ${dinheiro(l.total)}`).join("\n")}\nTotal: ${dinheiro(total)}\n\nEndereço: ${endereco.trim()}\nPagamento: ${pagamento}`;
  location.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
}

// recoloca o endereço digitado quando o carrinho é redesenhado
function desenharCarrinho(){
  conteudo.innerHTML = telaCarrinho();
  const campo = document.getElementById("endereco");
  if(campo) campo.value = endereco;
}

function telaCarrinho(){
  const lista = linhas();
  const topo = `<div class="topo"><button class="voltar">Voltar</button><h2>Seu carrinho</h2></div>`;
  if(!lista.length) return topo + `<p class="vazio">O carrinho está vazio. Volte e adicione suas bebidas.</p>`;
  const total = lista.reduce((s,l) => s + l.total, 0);
  return topo + `<div class="lista">${lista.map(l => `
    <div class="linha">
      <span>${l.nome}<b>${dinheiro(l.total)}</b></span>
      <button data-chave="${l.chave}" data-n="-1" aria-label="Tirar um">−</button>
      <strong>${l.qtd}</strong>
      <button data-chave="${l.chave}" data-n="1" aria-label="Colocar mais um">+</button>
    </div>`).join("")}
    <p class="total">Total: ${dinheiro(total)}</p>
    <div class="entrega">
      <label for="endereco">Endereço de entrega</label>
      <textarea id="endereco" rows="3" placeholder="Rua, número, bairro e complemento" autocomplete="street-address"></textarea>
      <fieldset>
        <legend>Forma de pagamento</legend>
        ${["Pix","Crédito","Débito"].map(p => `<label><input type="radio" name="pagamento" value="${p}" ${pagamento === p ? "checked" : ""}>${p}</label>`).join("")}
      </fieldset>
      <p id="aviso" role="alert"></p>
    </div>
    <button class="zap" id="enviar">Enviar pedido pelo WhatsApp</button>
  </div>`;
}

// ----- tela do produto -----
let produto, escolhida = 1;

function telaProduto(cat, [nome,preco,foto]){
  produto = {chave: `${cat.id}|${nome}`, unidade: valor(preco)};
  escolhida = 1;
  return `<div class="topo"><button class="voltar" data-para="${cat.id}">Voltar</button><h2>${nome}</h2></div>
  <div class="produto">
    <div class="card">${imagem(cat.icone, foto)}<span class="faixa">${preco} cada</span></div>
    <div class="quantos">
      <button data-passo="-1" aria-label="Tirar um">−</button>
      <strong id="qtd">1</strong>
      <button data-passo="1" aria-label="Colocar mais um">+</button>
    </div>
    <p class="total">Vai dar: <span id="subtotal"></span></p>
    <button id="adicionar" class="zap">Adicionar ao carrinho</button>
    <p class="geral">Já no carrinho: ${dinheiro(linhas().reduce((s,l) => s + l.total, 0))}<br>Tudo junto: <b id="tudo"></b></p>
  </div>`;
}

function atualizarProduto(){
  const sub = produto.unidade * escolhida;
  document.getElementById("qtd").textContent = escolhida;
  document.getElementById("subtotal").textContent = dinheiro(sub);
  document.getElementById("tudo").textContent = dinheiro(sub + linhas().reduce((s,l) => s + l.total, 0));
}

function mostrar(){
  const [rota, idCat, n] = location.hash.slice(1).split("/");
  const escolhido = rota === "p" ? CATEGORIAS.find(c => c.id === idCat) : null;
  const cat = CATEGORIAS.find(c => c.id === rota);
  if(escolhido?.itens[n]){
    conteudo.innerHTML = telaProduto(escolhido, escolhido.itens[n]);
    atualizarProduto();
  }else if(location.hash === "#carrinho"){
    desenharCarrinho();
  }else if(!cat){
    conteudo.innerHTML = `<div class="grade">${CATEGORIAS.map((c,i) => `<button class="card" style="--i:${i}" data-id="${c.id}">${imagem(c.icone, c.foto)}<span class="faixa">${c.nome}<small>${c.itens.length} opções</small></span></button>`).join("")}</div>`;
  }else{
    conteudo.innerHTML = `<div class="topo"><button class="voltar">Voltar</button><h2>${cat.nome}</h2></div>
    <div class="grade">${cat.itens.map(([nome,preco,foto],i) => `<button class="card" style="--i:${i}" data-id="p/${cat.id}/${i}">${imagem(cat.icone, foto)}<span class="faixa">${nome}<span class="preco">${preco}</span></span><span class="add">Escolher</span></button>`).join("")}</div>`;
  }
  // reinicia a animação de troca de tela
  conteudo.classList.remove("entra-direita","entra-esquerda");
  void conteudo.offsetWidth;
  conteudo.classList.add(location.hash.length > 1 ? "entra-direita" : "entra-esquerda");
  window.scrollTo(0,0);
}

conteudo.addEventListener("click", e => {
  const card = e.target.closest("[data-id]");
  if(card) location.hash = card.dataset.id;
  const volta = e.target.closest(".voltar");
  if(volta) location.hash = volta.dataset.para || "";
  const passo = e.target.closest("[data-passo]");
  if(passo){
    escolhida = Math.max(1, escolhida + Number(passo.dataset.passo));
    atualizarProduto();
  }
  if(e.target.closest("#adicionar")){
    mudar(produto.chave, escolhida);
    location.hash = "carrinho";
  }
  const qtd = e.target.closest("[data-chave]");
  if(qtd){
    mudar(qtd.dataset.chave, Number(qtd.dataset.n));
    desenharCarrinho();
  }
});
window.addEventListener("hashchange", mostrar);
conteudo.addEventListener("input", e => {
  if(e.target.id === "endereco") endereco = e.target.value;
  if(e.target.name === "pagamento") pagamento = e.target.value;
});
conteudo.addEventListener("click", e => { if(e.target.id === "enviar") enviarPedido(); });
document.getElementById("abrir-carrinho").addEventListener("click", () => location.hash = "carrinho");
salvar();
mostrar();
