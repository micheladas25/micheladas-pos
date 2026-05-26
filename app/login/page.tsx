"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [pin, setPin] = useState("");
  const [montado, setMontado] = useState(false);
  const router = useRouter();

  // Esto evita por completo el error de pantalla negra/roja en el iPhone
  useEffect(() => {
    setMontado(true);
  }, []);

  const presionarNumero = (num: string) => {
    if (pin.length < 4) {
      setPin(pin + num);
    }
  };

  const borrar = () => {
    setPin("");
  };

  const iniciarSesion = () => {
    if (pin === "1234") {
      router.push("/ventas");
    } else {
      alert("PIN incorrecto");
      setPin("");
    }
  };

  if (!montado) return null;

  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-4 select-none">
      <h1 className="text-5xl font-bold text-red-600">Micheladas</h1>
      <h2 className="text-4xl font-bold mb-10">Rojiblancas</h2>

      <div className="bg-zinc-900 p-8 rounded-3xl shadow-2xl w-full max-w-sm">
        <p className="text-center text-gray-400 mb-4">Ingresa tu PIN</p>

        {/* Nuevo Visor del PIN en cuadritos (Cero errores de hidratación) */}
        <div className="grid grid-cols-4 gap-3 mb-8 px-4">
          {[0, 1, 2, 3].map((index) => (
            <div
              key={index}
              className={`h-14 rounded-xl border-2 flex items-center justify-center text-2xl font-bold transition-all ${
                pin.length > index
                  ? "border-red-600 bg-red-600/20 text-red-500"
                  : "border-zinc-700 bg-black text-transparent"
              }`}
            >
              •
            </div>
          ))}
        </div>

        {/* Teclado numérico manual */}
        <div className="grid grid-cols-3 gap-4">
          <button type="button" onClick={() => presionarNumero("1")} className="bg-red-600 active:bg-red-800 text-2xl font-bold py-5 rounded-2xl text-white">1</button>
          <button type="button" onClick={() => presionarNumero("2")} className="bg-red-600 active:bg-red-800 text-2xl font-bold py-5 rounded-2xl text-white">2</button>
          <button type="button" onClick={() => presionarNumero("3")} className="bg-red-600 active:bg-red-800 text-2xl font-bold py-5 rounded-2xl text-white">3</button>
          
          <button type="button" onClick={() => presionarNumero("4")} className="bg-red-600 active:bg-red-800 text-2xl font-bold py-5 rounded-2xl text-white">4</button>
          <button type="button" onClick={() => presionarNumero("5")} className="bg-red-600 active:bg-red-800 text-2xl font-bold py-5 rounded-2xl text-white">5</button>
          <button type="button" onClick={() => presionarNumero("6")} className="bg-red-600 active:bg-red-800 text-2xl font-bold py-5 rounded-2xl text-white">6</button>
          
          <button type="button" onClick={() => presionarNumero("7")} className="bg-red-600 active:bg-red-800 text-2xl font-bold py-5 rounded-2xl text-white">7</button>
          <button type="button" onClick={() => presionarNumero("8")} className="bg-red-600 active:bg-red-800 text-2xl font-bold py-5 rounded-2xl text-white">8</button>
          <button type="button" onClick={() => presionarNumero("9")} className="bg-red-600 active:bg-red-800 text-2xl font-bold py-5 rounded-2xl text-white">9</button>

          <button type="button" onClick={borrar} className="bg-gray-700 active:bg-gray-800 text-xl font-bold py-5 rounded-2xl text-white">C</button>
          <button type="button" onClick={() => presionarNumero("0")} className="bg-red-600 active:bg-red-800 text-2xl font-bold py-5 rounded-2xl text-white">0</button>
          <button type="button" onClick={iniciarSesion} className="bg-green-600 active:bg-green-800 text-xl font-bold py-5 rounded-2xl text-white">OK</button>
        </div>
      </div>
    </main>
  );
}