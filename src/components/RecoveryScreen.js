import { useNavigate } from 'react-router-dom';


function RecoveryScreen() {
    const navigate = useNavigate();
  
    return (

        
      <div className="min-h-screen min-w-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-400">
    
       
        <button
          onClick={() => navigate('/')}
          className="absolute top-6 left-6 text-white text-lg hover:opacity-70"
        >
          ← Voltar
        </button>
  
        <h1 className="text-2xl font-bold mb-6">Recuperar Senha</h1>
  
       
      </div>
    );
  }
  export default RecoveryScreen;