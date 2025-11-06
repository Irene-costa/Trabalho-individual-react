import { useEffect, useState } from 'react'
import { ListFilme } from '../../components/ListFilme/ListFilme'
import { api } from '../../services/api'
import styles from './Home.module.css'


function Home() {
    const [filmes, setFilmes] = useState([])


    async function getFilmes() {
        try {
            const response = await api.get('discover/movie?&with_genres=27&language=pt-BR')
            console.log(response.data.results)
            setFilmes(response.data.results)
        }
        catch (error) {
            console.error(error)
        }
    }
    const removerFilme = (index) => {
        setFilmes([filmes.filter((x, i) => i !== index)])
    }
    useEffect(() => {
        getFilmes()
    }, [])

    return (
        <>
            <div className={styles.container}>
                <div className={styles.cardContainer}>
                    <ListFilme filmes={filmes} onRemoveFilme={removerFilme} />
                </div>

            </div>
            Home
        </>
    )
}

export default Home
