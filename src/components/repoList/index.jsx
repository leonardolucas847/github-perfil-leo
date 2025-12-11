import { useEffect, useState } from "react";
import styles from './repoList.module.css';

const ReposList = ({nomeDoUsuario}) => {
    const [repos, setRepos] = useState([]);
    const [estaCarregando, setEstaCarregando] = useState(true);
    useEffect (()=> {
        setEstaCarregando(true);
        fetch(`https://api.github.com/users/${nomeDoUsuario}/repos`)
        .then(res=> res.json())
        .then(resjson=> {
            setTimeout(()=>{
                setEstaCarregando(false)
                setRepos(resjson)
            },3000)
        })
    }, [nomeDoUsuario])
    return(
        <div className="container">
        {estaCarregando ? (
            <h1>Carregando...</h1>
        ) : (

        <ul className={styles.list}>
            {/* {repos.map(repositorio =>(  <<pode ser usado dessas duas formas <<<*/}
                {repos.map(({id, name,language,html_url})=> /*<<<<Dessa o a da de cima (desestruturação)  */
                <li key={id} className={styles.item}> 
                    <div className={styles.itemName}><b>Nome:</b> {name}</div>
                    <div className={styles.itemLanguage}><b>Linguagem:</b> {language} </div>
                    <a className={styles.itemLink} target="_blank" href={html_url}>Visitar no GitHub</a> 
                </li>
            )}
            <li>Repositório</li>
        </ul>
        )}
        
        </div>
    )
}
export default ReposList;