"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function LandingPage() {
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);
  const [mostrarPin, setMostrarPin] = useState(false);
  const [pin, setPin] = useState("");
  const [errorPin, setErrorPin] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return <div className="min-h-screen bg-black" />;
  }

  const manejarLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === "1234") {
      router.push("/ventas");
    } else {
      setErrorPin(true);
      setPin("");
      setTimeout(() => setErrorPin(false), 2000);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white flex flex-col justify-between p-6 relative overflow-hidden select-none">
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-red-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-zinc-900/50 rounded-full blur-[100px] pointer-events-none" />

      <div className="flex-1 flex flex-col items-center justify-center text-center max-w-sm mx-auto z-10">
        {/* LOGO DE ENTRADA RESTAURADO */}
        <div className="mb-4 bg-red-600/10 p-4 rounded-3xl border border-red-500/20 shadow-xl shadow-red-950/20">
          <span className="text-5xl">🍤</span>
        </div>
        
        <h1 className="text-3xl font-black tracking-tight bg-gradient-to-b from-white to-zinc-400 bg-clip-text text-transparent">
          Rojiblancas <span className="text-red-600 block">POS System</span>
        </h1>
        
        <p className="text-zinc-500 text-xs mt-2 max-w-[260px] leading-relaxed">
          Punto de venta inteligente para el control de micheladas, azulitos e inventario en tiempo real.
        </p>

        <button
          onClick={() => setMostrarPin(true)}
          className="w-full mt-10 bg-white text-black hover:bg-zinc-200 active:scale-95 transition-all font-bold py-4 rounded-2xl text-xs uppercase tracking-wider shadow-lg shadow-white/5 flex items-center justify-center gap-2"
        >
          ⚡ Entrar al Sistema
        </button>
      </div>

      <footer className="text-center text-[10px] text-zinc-600 font-mono z-10">
        © {new Date().getFullYear()} Micheladas Rojiblancas v1.2.0
      </footer>

      {mostrarPin && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="bg-zinc-900 border border-zinc-800/80 p-6 rounded-3xl w-full max-w-xs text-center shadow-2xl relative">
            <button 
              onClick={() => { setMostrarPin(false); setPin(""); }}
              className="absolute top-4 right-4 text-zinc-500 hover:text-white font-bold text-lg px-2"
            >
              ×
            </button>

            <span className="text-3xl">🔒</span>
            <h3 className="text-base font-black mt-2">Código de Seguridad</h3>
            <p className="text-zinc-500 text-[11px] mt-0.5">Ingresa tu PIN para desbloquear la caja</p>

            <form onSubmit={manejarLogin} className="mt-5">
              <input
                type="password"
                pattern="[0-9]*"
                inputMode="numeric"
                maxLength={4}
                placeholder="••••"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                autoFocus
                className={`w-full bg-black border ${errorPin ? 'border-red-600 text-red-500' : 'border-zinc-800 text-white'} p-3.5 rounded-xl text-center text-xl font-mono tracking-[1em] focus:outline-none focus:border-red-600 transition-all`}
              />

              {errorPin && (
                <p className="text-red-500 text-[10px] mt-2 font-bold">❌ PIN Incorrecto. Intenta de nuevo.</p>
              )}

              <div className="grid grid-cols-2 gap-2 mt-4">
                <button
                  type="button"
                  onClick={() => { setMostrarPin(false); setPin(""); }}
                  className="bg-zinc-800 text-zinc-400 font-bold py-2.5 rounded-xl text-xs uppercase"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={pin.length < 4}
                  className="bg-red-600 disabled:bg-zinc-800 disabled:text-zinc-600 text-white font-bold py-2.5 rounded-xl text-xs uppercase transition-colors"
                >
                  Verificar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}