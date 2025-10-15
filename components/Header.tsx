
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useWallet } from '../context/WalletContext';

const Header = () => {
  const { isConnected, address, connectWallet, disconnectWallet } = useWallet();
  const location = useLocation();

  const formatAddress = (addr: string | null) => {
    if (!addr) return '';
    return `${addr.substring(0, 6)}...${addr.substring(addr.length - 4)}`;
  };

  return (
    <header className="bg-gray-900/80 backdrop-blur-sm border-b border-gray-800 sticky top-0 z-50">
      <nav className="mx-auto flex max-w-7xl items-center justify-between p-4 lg:px-8" aria-label="Global">
        <div className="flex lg:flex-1">
          <Link to="/" className="-m-1.5 p-1.5">
            <span className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
              SatsPerp
            </span>
          </Link>
        </div>
        
        {location.pathname === '/dashboard' && isConnected && (
            <div className='hidden md:flex items-center gap-4 text-sm'>
                <a href="#" className='text-gray-300 hover:text-white'>Trade</a>
                <a href="#" className='text-gray-300 hover:text-white'>Portfolio</a>
                <a href="#" className='text-gray-300 hover:text-white'>Docs</a>
            </div>
        )}
        
        <div className="flex flex-1 justify-end">
          {isConnected ? (
            <div className="flex items-center gap-x-4">
              <span className="text-sm text-gray-400 hidden sm:block">{formatAddress(address)}</span>
              <button
                onClick={disconnectWallet}
                className="rounded-md bg-gray-700 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-gray-600 transition-colors"
              >
                Disconnect
              </button>
            </div>
          ) : (
            location.pathname === '/' &&
            <button
              onClick={connectWallet}
              className="rounded-md bg-orange-500 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-orange-600 transition-colors"
            >
              Connect Wallet
            </button>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Header;
