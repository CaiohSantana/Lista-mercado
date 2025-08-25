import { useState, useRef } from "react";
import ItemLista from "./ItemLista";

function App() {

  const [listaMercado, setListaMercado] = useState([])

  const inputAdicionar = useRef();

  const AdicionarElementoNaLista = () => {
    const novaLista = [...listaMercado]
    const valorInput = inputAdicionar.current.value;

    if (valorInput) {
      novaLista.push(valorInput)
      setListaMercado(novaLista)
      inputAdicionar.current.value = "";
    }
  }

  return (
    <div className="max-w-96 w-full flex flex-col items-center gap-4">
      <h1 className="text-3xl font-bold">Lista de Mercado</h1>
      <div class="w-full flex gap-2">
        <input class="w-full border border-gray-600 rounded-md px-2" ref={inputAdicionar} type="text" placeholder="Digite um Item" />
        <button className="rounded-md bg-green-400 text-white px-2 cursor-pointer hover:bg-green-200 transition" onClick={() => AdicionarElementoNaLista()}>Adicionar</button>
      </div>

      {listaMercado.length > 0 ? (<ul className="w-full flex flex-col gap-2">
        {listaMercado.map((itemLista, index) => (
          <ItemLista key={index} itemLista={itemLista} listaMercado={listaMercado} setListaMercado={setListaMercado} />
        ))}
      </ul>) : (<p>Não tem nenhum elemento na lista</p>)
      }
    </div>
  );
}

export default App