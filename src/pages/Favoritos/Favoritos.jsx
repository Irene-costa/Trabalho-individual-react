import { useState } from 'react'
import { FormFilme } from '../../components/FormFilme/FormFilme'
import styles from './Favoritos.module.css'

 const Favoritos =() => { 
    const[listaFavorito ,setListaFavorito] = useState("")  

    const adicionarFavorito = (novoFavorito) =>{
        setListaFavorito([...listaFavorito, novoFavorito])
    }
    

  return (
   <div className={styles.container}>
      <FormFilme onAddFavorito={adicionarFavorito} />
    </div>
  )
}

export default Favoritos
