import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";

export default function PersonagemForm() {
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const [dados, setDados] = useState([]);
  const origem = watch("origem");

  // Converte imagem em base64
  const toBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
    });

  // Carrega personagens ao iniciar
  useEffect(() => {
    const personagensSalvos = JSON.parse(localStorage.getItem("personagens")) || [];
    setDados(personagensSalvos);
  }, []);

  // Função para remover personagem
  const removerPersonagem = (index) => {
    const novosPersonagens = [...dados];
    novosPersonagens.splice(index, 1);
    setDados(novosPersonagens);
    localStorage.setItem("personagens", JSON.stringify(novosPersonagens));
  };

  // Enviar novo personagem
  const onSubmit = async (data) => {
    if (data.imagem && data.imagem[0]) {
      data.previewUrl = await toBase64(data.imagem[0]);
    }

    let personagensSalvos = JSON.parse(localStorage.getItem("personagens")) || [];
    personagensSalvos.push(data);

    if (personagensSalvos.length > 6) {
      personagensSalvos = personagensSalvos.slice(personagensSalvos.length - 6);
    }

    localStorage.setItem("personagens", JSON.stringify(personagensSalvos));
    setDados(personagensSalvos);
  };

  return (
    <div style={{
      fontFamily: "'Inter', sans-serif",
      background: "#f0f2f5",
      padding: "40px",
      minHeight: "100vh",
    }}>
      <style>
        {`@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600&display=swap');`}
      </style>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "40px", justifyContent: "center" }}>
        <form onSubmit={handleSubmit(onSubmit)} style={{
          background: "white",
          padding: "30px",
          borderRadius: "12px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
          flex: "1 1 320px",
          maxWidth: "400px"
        }}>
          <h2 style={{ marginBottom: "20px", fontWeight: "600", color: "#333" }}>Crie seu personagem</h2>

          <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
            <input placeholder="Nome" {...register("nome", { required: "O nome é obrigatório" })} className="input" />
            {errors.nome && <p className="error">{errors.nome.message}</p>}

            <input type="file" accept="image/*" {...register("imagem", { required: "Envie uma imagem" })} />
            {errors.imagem && <p className="error">{errors.imagem.message}</p>}

            <input placeholder="Habilidades/Poderes" {...register("habilidades", { required: "Informe pelo menos uma habilidade" })} className="input" />
            {errors.habilidades && <p className="error">{errors.habilidades.message}</p>}

            <textarea placeholder="História/Lore" {...register("historia", {
              required: "A história é obrigatória",
              minLength: { value: 10, message: "Mínimo de 10 caracteres" }
            })} className="input" rows={3} />
            {errors.historia && <p className="error">{errors.historia.message}</p>}

            <input placeholder="Objetivo" {...register("objetivo", { required: "Informe o objetivo" })} className="input" />
            {errors.objetivo && <p className="error">{errors.objetivo.message}</p>}

            <select {...register("origem", { required: "Escolha a origem" })} className="input">
              <option value="">Selecione a origem</option>
              <option value="original">Original</option>
              <option value="universo">Baseado em Universo Conhecido</option>
            </select>
            {errors.origem && <p className="error">{errors.origem.message}</p>}

            {origem === "universo" && (
              <>
                <input placeholder="Universo" {...register("universo", { required: "Informe o universo" })} className="input" />
                {errors.universo && <p className="error">{errors.universo.message}</p>}
              </>
            )}

            <button type="submit" style={{
              backgroundColor: "#5561f0",
              color: "#fff",
              border: "none",
              padding: "12px",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: "600",
              marginTop: "10px"
            }}>Criar</button>
          </div>
        </form>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
          flex: "2 1 500px"
        }}>
          {dados.map((personagem, index) => (
            <div key={index} style={{
              background: "white",
              borderRadius: "12px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              padding: "20px",
              textAlign: "center"
            }}>
              <h3 style={{ color: "#333", marginBottom: "10px" }}>{personagem.nome}</h3>

              {personagem.previewUrl && (
                <div style={{
                  width: "100%",
                  height: "180px",
                  overflow: "hidden",
                  borderRadius: "8px",
                  marginBottom: "10px"
                }}>
                  <img
                    src={personagem.previewUrl}
                    alt="preview"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block"
                    }}
                  />
                </div>
              )}

              <p><strong>Habilidades:</strong> {personagem.habilidades}</p>
              <p><strong>História:</strong> {personagem.historia}</p>
              <p><strong>Objetivo:</strong> {personagem.objetivo}</p>
              <p><strong>Origem:</strong> {personagem.origem}</p>
              {personagem.universo && <p><strong>Universo:</strong> {personagem.universo}</p>}

              <button
                onClick={() => removerPersonagem(index)}
                style={{
                  marginTop: "10px",
                  backgroundColor: "#e74c3c",
                  color: "white",
                  border: "none",
                  padding: "8px 12px",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "bold"
                }}
              >
                Excluir
              </button>
            </div>
          ))}
        </div>
      </div>

      <style>
        {`
          .input {
            padding: 10px;
            border: 1px solid #ccc;
            border-radius: 6px;
            font-size: 14px;
            outline: none;
            transition: border-color 0.3s;
          }

          .input:focus {
            border-color: #5561f0;
            box-shadow: 0 0 0 2px rgba(85, 97, 240, 0.2);
          }

          .error {
            color: #e74c3c;
            font-size: 13px;
            margin: -10px 0 10px;
          }
        `}
      </style>
    </div>
  );
}




