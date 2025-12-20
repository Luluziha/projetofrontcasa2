import { useNavigate } from 'react-router-dom';
import CasaIcon from '../assets/casa-inteligente (1).png';


function CadastroScreen() {
    const navigate = useNavigate();
  
    return (

        
      <div className="min-h-screen min-w-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-400">
        <div className="flex flex-col items-center">
<img
  src={CasaIcon}
  alt="Casa Inteligente"
  className="w-40 mx-auto mb-6 opacity-25 invert"
/>
    <path strokeLinecap="round" strokeLinejoin="round"
      d="M3 12l9-9 9 9M4.5 10.5V21h15V10.5" />

      <div className="w-full max-w-sm p-6">
        
        <h1 className="text-white text-2xl font-bold text-center mb-8">
          Faça seu Cadastro no APP Casa Inteligente
        </h1>

       
        <button
          onClick={() => navigate('/')}
          className="absolute top-6 left-6 text-white text-lg hover:opacity-70"
        >
          ← Voltar
        </button>
  
        <h1 className="text-2xl font-bold mb-6">Cadastro</h1>
  
        {/* formulário aqui */}
  
      </div>
      </div>
      </div>
    );
  }
  
  export default CadastroScreen;