
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useWallet } from '../context/WalletContext';
import Header from '../components/Header';

const FeatureCard: React.FC<{ title: string, description: string, icon: React.ReactNode }> = ({ title, description, icon }) => (
  <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700 backdrop-blur-sm">
    <div className="flex items-center justify-center h-12 w-12 rounded-full bg-orange-500/20 text-orange-500 mb-4">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-2">{title}</h3>
    <p className="text-gray-400">{description}</p>
  </div>
);

const LandingPage = () => {
  const navigate = useNavigate();
  const { connectWallet, isConnected } = useWallet();

  const handleConnect = async () => {
    await connectWallet();
    if(isConnected) {
        navigate('/dashboard');
    }
  };
  
  React.useEffect(() => {
    if (isConnected) {
      navigate('/dashboard');
    }
  }, [isConnected, navigate]);

  return (
    <div className="min-h-screen bg-gray-900 text-white overflow-hidden">
      <Header />
      <main className="relative isolate px-6 pt-14 lg:px-8">
        <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80" aria-hidden="true">
          <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#F7931A] opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]" style={{clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)'}}></div>
        </div>
        <div className="mx-auto max-w-4xl py-32 sm:py-48 lg:py-56 text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
            SatsPerp
          </h1>
          <p className="mt-6 text-2xl leading-8 text-gray-300 font-semibold">
            Native Bitcoin Collateral Perpetuals
          </p>
          <p className="mt-4 text-lg leading-8 text-gray-400">
            Trade perpetuals with self-custody BTC, powered by Starknet for gasless execution.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <button
              onClick={handleConnect}
              className="rounded-md bg-orange-500 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-orange-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 transition-all duration-300 transform hover:scale-105"
            >
              Connect Xverse Wallet
            </button>
          </div>
        </div>
        
        <div className="mx-auto max-w-7xl px-6 lg:px-8 -mt-24 sm:-mt-32 mb-32">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              title="Native BTC Collateral"
              description="Use your self-custodied Bitcoin as collateral without bridging or wrapping."
              icon={<BitcoinIcon />}
            />
            <FeatureCard 
              title="Gasless Trading"
              description="Execute trades instantly with zero gas fees, powered by AVNU Paymaster on Starknet."
              icon={<ZapIcon />}
            />
            <FeatureCard 
              title="AI-Powered Insights"
              description="Get suggestions on leverage and stop-loss from our integrated AI Trading Assistant."
              icon={<SparklesIcon />}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

const BitcoinIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8v2m0 4v2m0-6h.01M12 18h.01M17 12h-2m-4 0H9m12-4.586A9 9 0 103.414 7.414 9 9 0 0021 12h-2z" />
    </svg>
);

const ZapIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
);

const SparklesIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M19 3v4M17 5h4M14 11l-1.4-1.4a4 4 0 00-5.2 0L5 12l5 5 2.4-2.4a4 4 0 000-5.2zM12 10.5l4.5 4.5m-3-10l3.5 3.5" />
    </svg>
);

export default LandingPage;
