import { useState} from "react"
import styles from "./FormFilme.module.css"
import { postApi } from "../../services/api"
export const FormFilme = ({onAddFavorito}) =>{
    const[nome ,setNome] = useState("") 
    const[descricao ,setDescricao] = useState("")  

const handleSubmit = (e) => {
    e.preventDefault();
    if (!nome || !descricao) return alert("Preencha todos os campos!");

    onAddFavorito({ nome, descricao });
    createUser()
    setNome("");
    setDescricao("");
  };
  async function createUser() {
  try {
    const response = await postApi.post("projects", {
        name: nome, 
        description: descricao
    } );

    console.log("✅ Filme adicionado com sucesso:");
    console.log(response.data);
    return response.data;
  } catch (error) {
    console.error("❌ Erro ao adicionar Filme :", error.message);
  }
}
    return(
<div>
<form
      onSubmit={handleSubmit}
      className={styles.form}
    >
      <input
        type="text"
        placeholder="Nome"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
        className={styles.input}
      />
      <input
        type="text"
        placeholder="Descricao"
        value={descricao}
        onChange={(e) => setDescricao(e.target.value)}
        className={styles.input}
      />
      <button type="submit" className={styles.button}>Adicionar Favorito</button>
    </form>
 
 
 
</div>
    )
}