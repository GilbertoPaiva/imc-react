import { useMemo, useState } from "react";
import "./App.css";

const formatNumber = (value) =>
  Number.isFinite(value) ? value.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : "--";

const classifyImc = (imc) => {
  if (!Number.isFinite(imc)) return "";
  if (imc < 18.5) return "Abaixo do peso";
  if (imc < 25) return "Peso normal";
  if (imc < 30) return "Sobrepeso";
  if (imc < 35) return "Obesidade grau I";
  if (imc < 40) return "Obesidade grau II";
  return "Obesidade grau III";
};

function App() {
  const [altura, setAltura] = useState("1.70");
  const [peso, setPeso] = useState("70");
  const [foiCalculado, setFoiCalculado] = useState(false);

  const imc = useMemo(() => {
    const alturaM = parseFloat(altura.replace(",", "."));
    const pesoKg = parseFloat(peso.replace(",", "."));
    if (!alturaM || !pesoKg) return NaN;
    return pesoKg / (alturaM * alturaM);
  }, [altura, peso]);

  const classificacao = classifyImc(imc);

  const handleSubmit = (event) => {
    event.preventDefault();
    setFoiCalculado(true);
  };

  const formValido = altura.trim().length > 0 && peso.trim().length > 0;

  return (
    <div className="page">
      <header className="hero">
        <div>
          <p className="eyebrow">Saúde · IMC</p>
          <h1>Calculadora de IMC</h1>
          <p className="subtitle">Informe altura (m) e peso (kg) para ver seu índice de massa corporal e classificação.</p>
        </div>
      </header>

      <main className="content">
        <form className="card form" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="altura">Altura (m)</label>
            <input
              id="altura"
              type="text"
              inputMode="decimal"
              placeholder="Ex.: 1,75"
              value={altura}
              onChange={(e) => setAltura(e.target.value)}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="peso">Peso (kg)</label>
            <input
              id="peso"
              type="text"
              inputMode="decimal"
              placeholder="Ex.: 72,5"
              value={peso}
              onChange={(e) => setPeso(e.target.value)}
              required
            />
          </div>

          <button className="primary" type="submit" disabled={!formValido}>Calcular IMC</button>
        </form>

        <section className="card resultado">
          <div className="resultado__valor">
            <p className="eyebrow">IMC</p>
            <p className="valor">{foiCalculado ? formatNumber(imc) : "--"}</p>
          </div>
          <div className="resultado__classificacao">
            <p className="eyebrow">Classificação</p>
            <p className="classificacao">{foiCalculado ? classificacao : "Preencha os dados e calcule."}</p>
          </div>
        </section>

        <section className="card tabela">
          <h2>Tabela de classificação</h2>
          <ul>
            <li><span>Abaixo de 18,5</span><span>Abaixo do peso</span></li>
            <li><span>18,5 – 24,9</span><span>Peso normal</span></li>
            <li><span>25 – 29,9</span><span>Sobrepeso</span></li>
            <li><span>30 – 34,9</span><span>Obesidade grau I</span></li>
            <li><span>35 – 39,9</span><span>Obesidade grau II</span></li>
            <li><span>40 ou mais</span><span>Obesidade grau III</span></li>
          </ul>
        </section>
      </main>
    </div>
  );
}

export default App;
