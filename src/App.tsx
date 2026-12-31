import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { HomePage } from './pages/HomePage';
import { SuccessPage } from './pages/SuccessPage';
import { SplashScreen } from './pages/SplashScreen';
import { RegisterPage } from './pages/RegisterPage';
import { UserProfilePage } from './pages/UserProfilePage';
import { OnboardingPage } from './pages/OnboardingPage';
import { CookieConsent } from './components/CookieConsent';
import { InstallPWA } from './components/InstallPWA';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/splash" element={<SplashScreen />} />
        <Route path="/onboarding" element={<OnboardingPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/*"
          element={
            <div className="min-h-screen bg-gray-100">
              <Header />
              <main className="container mx-auto px-4 py-4">
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/success" element={<SuccessPage />} />
                  <Route path="/profile" element={<UserProfilePage />} />
                </Routes>
              </main>
              
              <footer className="bg-white text-gray-800 py-6 mt-10">
                <div className="container mx-auto px-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-sm">
                    <div>
                      <h3 className="text-base font-bold mb-2">Contato</h3>
                      <p className="text-gray-500">WhatsApp: (11) 97060-3441</p>
                      <p className="text-gray-500">Email: radiotatuapefm@gmail.com</p>
                    </div>
                    <div>
                      <h3 className="text-base font-bold mb-2">Endereço</h3>
                      <p className="text-gray-500">Rua Dante Pellacani, 92</p>
                      <p className="text-gray-500">Vila Regente Feijó, São Paulo - SP</p>
                    </div>
                    <div>
                      <h3 className="text-base font-bold mb-2">Horário de Funcionamento</h3>
                      <p className="text-gray-500">24 horas - Todos os dias</p>
                    </div>
                  </div>
                </div>
                <div className="text-center mt-5">
                  <a
                    href="https://www.ifood.com.br/delivery/sao-paulo-sp/adega-24-horas-radio-tatuape-fm-vila-regente-feijo/7240887e-98ba-45e3-a55a-2ad2667f82a2"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-xs text-gray-600 border border-gray-300 rounded-full px-4 py-1.5 hover:border-red-400 hover:text-red-600 transition-colors"
                  >
                    Prefere comprar pelo iFood? Pedir no iFood
                  </a>
                </div>
                <p className="text-center text-xs mt-4">
                  <a href="/sobre.html" className="text-gray-600 underline hover:text-teal-800">Sobre a Adega 24 Horas</a>
                </p>
                <p className="text-center text-[11px] text-gray-500 mt-2">Parceiros: Uber • Mercado Pago</p>
                <div className="text-center text-[11px] text-gray-500 mt-3 border-t border-gray-200 pt-3">
                  <p>Adega 24 Horas Rádio Tatuapé FM</p>
                  <p>CNPJ: 65.646.583/0001-78</p>
                  <p>Rua Dante Pellacani, 92 - Vila Regente Feijó, São Paulo - SP • Aberto 24 horas</p>
                  <p className="mt-1">Beba com moderação. Proibido para menores de 18 anos.</p>
                </div>
              </footer>
              <CookieConsent />
              <InstallPWA />
            </div>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
