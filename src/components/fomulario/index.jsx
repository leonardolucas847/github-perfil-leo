import { useState, useEffect } from "react"

const Formulario = () => {
    const [valorA, setValorA] = useState(0);
    const [valorB, setValorB] = useState(0);
    const [valorC, setValorC] = useState(0);
    const [nome, setNome] = useState('');

    useEffect(()=>{
        console.log('o nome mudou')
    }, [nome])
    useEffect(()=>{
        console.log('o componetente iniciou')
        return () => {
            console.log ('o componete terminou')
        }
    }, []);

    const alteraNome= (evento) => {
        return setNome( evento.target.value)
    }
    const renderizaResultado = () => {
        const soma = valorA + valorB + valorC;
        const media = soma / 3;
        if (media >= 7) {
            return (
                <div>
                    <p> Olá {nome}, você foi aprovado </p>
                </div>
            )
        }
        else {
            return (
                <div>
                    <p>Olá {nome}, você foi reprovado</p>
                </div>
            )
        }
    }
    return (
        <form action="">
            <ul>
            {[1, 2, 3, 4, 5].map(item => <li key={item}>{item}</li>)}
            </ul>
            <input type="text" name="" id=""  placeholder="insira seu nome" onChange={alteraNome}/>
            <input type="number" placeholder="nota da materia A " onChange={evento => setValorA(parseFloat( evento.target.value))} />
            <input type="number" placeholder="nota da materia B " onChange={evento => setValorB(parseFloat( evento.target.value))} />
            <input type="number" placeholder="nota da materia C " onChange={evento => setValorC(parseFloat( evento.target.value))} />
            {renderizaResultado()}
        </form>
    )
}
export default Formulario