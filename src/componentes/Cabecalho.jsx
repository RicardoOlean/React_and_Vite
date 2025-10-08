//export function: estou fazendo uma função que pode ser chamada em outro lugar
//Cabecalho: o nome do meu componente é o mesmo do arquivo
//()recebe paramentros
//{}é o script da minha função
//TODO RETURN EXECUTA SOMENTE UMS TAG MAIOR

import estilo from './Cabecalho.module.css';

export function Cabecalho(){
    return(
        <header className={estilo.cabecalho}>
            <h1 className={estilo.titulo}>Cabecalho</h1>
        </header>
    )
}