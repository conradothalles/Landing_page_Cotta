const raiz = document.documentElement;
const botaoTema = document.querySelector(".alternar-tema");
const botaoIdioma = document.querySelector(".alternar-idioma");
const chaveTema = "colegio-cotta-tema";
const chaveIdioma = "colegio-cotta-idioma";
let temaInicial = "escuro";
let idiomaInicial = "pt-BR";

try {
    if (localStorage.getItem(chaveTema) === "claro") {
        temaInicial = "claro";
    }
    if (localStorage.getItem(chaveIdioma) === "en") {
        idiomaInicial = "en";
    }
} catch {
    // Os controles continuam disponíveis sem acesso ao armazenamento.
}

const textos = Array.from(document.querySelectorAll("[data-en]"), (elemento) => ({
    elemento,
    portugues: elemento.textContent,
    ingles: elemento.dataset.en,
}));
const atributos = ["aria-label", "alt", "title", "content"].flatMap((nome) =>
    Array.from(document.querySelectorAll(`[data-en-${nome}]`), (elemento) => ({
        elemento,
        nome,
        portugues: elemento.getAttribute(nome),
        ingles: elemento.getAttribute(`data-en-${nome}`),
    }))
);

function aplicarTema(tema) {
    raiz.dataset.tema = tema;
    const acoes = raiz.lang === "en"
        ? { claro: "Switch to dark mode", escuro: "Switch to light mode" }
        : { claro: "Ativar modo escuro", escuro: "Ativar modo claro" };
    const acao = acoes[tema];
    botaoTema.setAttribute("aria-label", acao);
    botaoTema.title = acao;
}

function aplicarIdioma(idioma) {
    const emIngles = idioma === "en";
    raiz.lang = idioma;

    for (const { elemento, portugues, ingles } of textos) {
        elemento.textContent = emIngles ? ingles : portugues;
    }
    for (const { elemento, nome, portugues, ingles } of atributos) {
        elemento.setAttribute(nome, emIngles ? ingles : portugues);
    }

    const acao = emIngles ? "Mudar para português" : "Switch to English";
    botaoIdioma.lang = emIngles ? "pt-BR" : "en";
    botaoIdioma.textContent = emIngles ? "PT" : "EN";
    botaoIdioma.setAttribute("aria-label", acao);
    botaoIdioma.title = acao;
    aplicarTema(raiz.dataset.tema);
}

raiz.dataset.tema = temaInicial;
aplicarIdioma(idiomaInicial);
botaoTema.hidden = false;
botaoIdioma.hidden = false;

botaoTema.addEventListener("click", () => {
    const novoTema = raiz.dataset.tema === "claro" ? "escuro" : "claro";
    aplicarTema(novoTema);

    try {
        localStorage.setItem(chaveTema, novoTema);
    } catch {
        // O tema selecionado continua aplicado na página atual.
    }
});

botaoIdioma.addEventListener("click", () => {
    const novoIdioma = raiz.lang === "en" ? "pt-BR" : "en";
    aplicarIdioma(novoIdioma);

    try {
        localStorage.setItem(chaveIdioma, novoIdioma);
    } catch {
        // O idioma selecionado continua aplicado na página atual.
    }
});
