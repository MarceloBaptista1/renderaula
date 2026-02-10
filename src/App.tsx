import { useState } from "react";
import logoImg from "./assets/logo.png";
import "./App.css";

function App() {
    const [textoFrase, setTextoFrase] = useState("");
    const [categoriaSelecionada, setCategoriaSelecionada] = useState(0);

    const allFrases = [
        {
            id: 1,
            nome: "Motivação",
            frases: [
                "A versão de você que vence nunca desistiu nos dias difíceis.",
                "A constância vence o talento quando o talento não é constante.",
                "O desconforto de hoje é o preço da evolução de amanhã.",
                "Disciplina é fazer o que precisa ser feito mesmo sem vontade.",
                "Quem insiste quando cansa chega onde poucos chegam.",
                "Resultados vêm para quem não negocia com a própria preguiça.",
                "Você não precisa estar pronto, precisa estar em movimento.",
                "Todo progresso começa quando você decide não parar.",
                "O foco diário constrói o sucesso silencioso.",
                "Se fosse fácil, qualquer um chegaria lá.",
            ],
        },
        {
            id: 2,
            nome: "Bom dia",
            frases: [
                "Bom dia! Que hoje você tenha foco, coragem e constância.",
                "Bom dia! Cada manhã é uma nova chance de fazer dar certo.",
                "Bom dia! Comece o dia com atitude, o resto se ajusta.",
                "Bom dia! Quem vence o dia cedo, vence o dia inteiro.",
                "Bom dia! Faça hoje valer mais do que ontem.",
                "Bom dia! Pequenas ações hoje, grandes resultados amanhã.",
                "Bom dia! Levante com propósito, não por obrigação.",
                "Bom dia! O dia só começa quando você decide agir.",
                "Bom dia! Energia certa, mentalidade forte.",
                "Bom dia! Trabalhe em silêncio e deixe o resultado falar.",
            ],
        },
    ];

    function handleSwitchCategory(index: number) {
        setCategoriaSelecionada(index);
    }

    function gerarFrases() {
        let numeroAleatorio = Math.floor(
            Math.random() * allFrases[categoriaSelecionada].frases.length,
        );
        setTextoFrase(
            `"${allFrases[categoriaSelecionada].frases[numeroAleatorio]}"`,
        );
    }

    return (
        <div className="container">
            <img src={logoImg} alt="logo" className="logo" />

            <h2 className="title">Categorias</h2>
            <section className="category-area">
                {allFrases.map((item, index) => (
                    <button
                        key={item.id}
                        className="category-button"
                        style={{
                            borderWidth:
                                item.nome ===
                                allFrases[categoriaSelecionada].nome
                                    ? 2
                                    : 0,
                            borderColor: "#1fa4db",
                        }}
                        onClick={() => handleSwitchCategory(index)}
                    >
                        {item.nome}
                    </button>
                ))}
            </section>

            <button className="gerador" onClick={gerarFrases}>
                Gerar frase
            </button>

            {textoFrase !== "" && <p className="textoFrase">{textoFrase}</p>}
        </div>
    );
}
export default App;
