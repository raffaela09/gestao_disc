

export default function App() {
  return (
    <div className="min-h-screen w-full bg-gray-200 flex py-10 ">
      <div className="w-[90%] bg-white h-[150px] mx-auto flex justify-between items-center p-12 rounded-md shadow">
        <div className="gap-10">
          <h1 className="font-bold text-3xl text-blue-700">Painel da Disciplina</h1>
          <p className="text-m text-gray-400">Módulo Atual: Estrutura de Repetição e Funções</p>
        </div>
        <div>
          <button className="bg-blue-700 text-white font-bold p-3 rounded-lg shadow">Publicar Novo Exercicio</button>
        </div>
      </div>
    </div>
  )
}