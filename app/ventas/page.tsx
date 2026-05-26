"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

// --- MENÚ DE PRODUCTOS ---
const MENU_ROJIBLANCAS = [
  { id: 1, nombre: "Miche Camarón 12", precio: 120, color: "bg-red-600" },
  { id: 2, nombre: "Miche Camarón 18", precio: 150, color: "bg-red-700" },
  { id: 3, nombre: "Miche Camarón 24", precio: 180, color: "bg-red-800" },
  { id: 4, nombre: "Miche Sencilla", precio: 75, color: "bg-zinc-700" },
  { id: 5, nombre: "Miche Cubana", precio: 85, color: "bg-amber-700" },
  { id: 6, nombre: "Pantera Rosa Med", precio: 45, color: "bg-pink-600" },
  { id: 7, nombre: "Pantera Rosa Litro", precio: 60, color: "bg-pink-700" },
  { id: 8, nombre: "Azulito Medio", precio: 45, color: "bg-blue-600" },
  { id: 9, nombre: "Azulito Litro", precio: 60, color: "bg-blue-700" },
  { id: 10, nombre: "Cerillitos", precio: 45, color: "bg-orange-600" },
  { id: 11, nombre: "Cerillitos Camarón", precio: 75, color: "bg-orange-700" },
  { id: 12, nombre: "Charola Camarones", precio: 130, color: "bg-emerald-700" },
];

// --- LISTA DE MESEROS ---
const MESEROS = ["Jovane", "María", "Dominic", "Maricela", "Barra / Mostrador"];

// --- INVENTARIO INICIAL ---
const INVENTARIO_INICIAL = {
  vasos: 50,
  camarones: 120,
  clamato: 10, 
  cervezas: 35, 
  cervezasLata: 44, 
  panteraRosa: 45, 
  azulito: 45 
};

export default function VentasPage() {
  const router = useRouter();
  
  // Estados para controlar que cargue bien en celulares
  const [isClient, setIsClient] = useState(false);
  const [carrito, setCarrito] = useState<any[]>([]);
  const [historialVentas, setHistorialVentas] = useState<any[]>([]);
  const [dineroTotalDia, setDineroTotalDia] = useState(0);
  const [inventario, setInventario] = useState(INVENTARIO_INICIAL);

  const [ventaSeleccionada, setVentaSeleccionada] = useState<any>(null);
  const [ticketReciente, setTicketReciente] = useState<any>(null);
  const [telefonoCliente, setTelefonoCliente] = useState("");
  const [meseroSeleccionado, setMeseroSeleccionado] = useState(MESEROS[0]);

  // Esto obliga al iPhone a esperar a que la página esté cargada antes de mostrar nada
  useEffect(() => {
    setIsClient(true);
    
    const ventasGuardadas = localStorage.getItem("rojiblancas_ventas");
    const totalGuardado = localStorage.getItem("rojiblancas_total");
    const invGuardado = localStorage.getItem("rojiblancas_inventario");
    
    if (ventasGuardadas) setHistorialVentas(JSON.parse(ventasGuardadas));
    if (totalGuardado) setDineroTotalDia(Number(totalGuardado));
    if (invGuardado) setInventario(JSON.parse(invGuardado));
  }, []);

  // Si no se ha cargado en el cliente (celular), muestra pantalla negra de carga momentánea
  if (!isClient) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <p className="text-zinc-500 font-mono text-sm animate-pulse">Cargando Sistema Rojiblancas...</p>
      </div>
    );
  }

  const agregarAlCarrito = (producto: any) => {
    const existe = carrito.find((item) => item.id === producto.id);
    if (existe) {
      setCarrito(carrito.map((item) => item.id === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item));
    } else {
      setCarrito([...carrito, { ...producto, cantidad: 1 }]);
    }
  };

  const restarDelCarrito = (id: number) => {
    const existe = carrito.find((item) => item.id === id);
    if (!existe) return;
    if (existe.cantidad === 1) {
      setCarrito(carrito.filter((item) => item.id !== id));
    } else {
      setCarrito(carrito.map((item) => item.id === id ? { ...item, cantidad: item.cantidad - 1 } : item));
    }
  };

  const totalCarrito = carrito.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);

  const registrarCobro = () => {
    if (carrito.length === 0) return;

    let nuevoInv = { ...inventario };

    carrito.forEach((item) => {
      const cant = item.cantidad;
      if (item.id === 1) { nuevoInv.camarones -= 12 * cant; nuevoInv.vasos -= 1 * cant; nuevoInv.cervezas -= 1 * cant; nuevoInv.clamato -= 0.2 * cant; }
      if (item.id === 2) { nuevoInv.camarones -= 18 * cant; nuevoInv.vasos -= 1 * cant; nuevoInv.cervezas -= 1 * cant; nuevoInv.clamato -= 0.2 * cant; }
      if (item.id === 3) { nuevoInv.camarones -= 24 * cant; nuevoInv.vasos -= 1 * cant; nuevoInv.cervezas -= 1 * cant; nuevoInv.clamato -= 0.2 * cant; }
      if (item.id === 4) { nuevoInv.vasos -= 1 * cant; nuevoInv.cervezas -= 1 * cant; nuevoInv.clamato -= 0.2 * cant; }
      if (item.id === 5) { nuevoInv.vasos -= 1 * cant; nuevoInv.cervezasLata -= 1 * cant; } 
      if (item.id === 6) { nuevoInv.panteraRosa -= 0.5 * cant; nuevoInv.vasos -= 0.5 * cant; }
      if (item.id === 7) { nuevoInv.panteraRosa -= 1 * cant; nuevoInv.vasos -= 1 * cant; }
      if (item.id === 8) { nuevoInv.azulito -= 0.5 * cant; nuevoInv.vasos -= 0.5 * cant; }
      if (item.id === 9) { nuevoInv.azulito -= 1 * cant; nuevoInv.vasos -= 1 * cant; }
      if (item.id === 10) { nuevoInv.vasos -= 1 * cant; nuevoInv.cervezas -= 1 * cant; }
      if (item.id === 11) { nuevoInv.camarones -= 4 * cant; nuevoInv.vasos -= 1 * cant; nuevoInv.cervezas -= 1 * cant; } 
      if (item.id === 12) { nuevoInv.camarones -= 12 * cant; } 
    });

    if (nuevoInv.camarones < 0 || nuevoInv.cervezas < 0 || nuevoInv.vasos < 0 || nuevoInv.cervezasLata < 0) {
      const continuar = window.confirm("¡Alerta! Insumos insuficientes en almacén. ¿Registrar venta de todos modos?");
      if (!continuar) return;
    }

    const nuevaVenta = {
      id: Date.now(),
      productos: [...carrito],
      total: totalCarrito,
      mesero: meseroSeleccionado,
      hora: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const nuevoHistorial = [nuevaVenta, ...historialVentas];
    const nuevoTotalDia = dineroTotalDia + totalCarrito;

    setHistorialVentas(nuevoHistorial);
    setDineroTotalDia(nuevoTotalDia);
    setInventario(nuevoInv);
    
    localStorage.setItem("rojiblancas_ventas", JSON.stringify(nuevoHistorial));
    localStorage.setItem("rojiblancas_total", nuevoTotalDia.toString());
    localStorage.setItem("rojiblancas_inventario", JSON.stringify(nuevoInv));

    setTicketReciente(nuevaVenta);
    setTelefonoCliente("");
    setCarrito([]);
  };

  const enviarTicketWhatsApp = () => {
    if (!ticketReciente) return;

    let mensaje = `🔴⚪ *MICHELADAS ROJIBLANCAS* 🔴⚪\n`;
    mensaje += `   _¡Las mejores y más frías de la zona!_ 🍤🍻\n\n`;
    
    mensaje += `📅 *Hora:* ${ticketReciente.hora}\n`;
    mensaje += `👤 *Atendió:* ${ticketReciente.mesero}\n`;
    mensaje += `----------------------------------------\n`;
    
    ticketReciente.productos.forEach((p: any) => {
      mensaje += `🔹 *${p.cantidad}x* ${p.nombre} -> _$${p.precio * p.cantidad}_\n`;
    });

    mensaje += `----------------------------------------\n`;
    mensaje += `💰 *TOTAL A PAGAR: $${ticketReciente.total} MXN*\n\n`;
    
    mensaje += `📍 *Ubicación:* Av. De los deportes Manzana 007 , Col. Xacopinca,54962 Tultepec, Méx.\n`; 
    mensaje += `📱 *Síguenos en Insta:* @michesrojiblancas1906\n\n`; 
    
    mensaje += `✨ *¡Muchísimas gracias por tu preferencia!* ✨\n`;
    mensaje += `🔥 _Nota: En tu próxima compra de 3 miches, ¡la cuarta va con papas gratis presentando este ticket!_ 🤤🍻`; 

    const numLimpio = telefonoCliente.replace(/\D/g, "");
    
    const url = numLimpio.length === 10 
      ? `https://api.whatsapp.com/send?phone=52${numLimpio}&text=${encodeURIComponent(mensaje)}`
      : `https://api.whatsapp.com/send?text=${encodeURIComponent(mensaje)}`;

    window.open(url, "_blank");
    setTicketReciente(null);
  };

  const cerrarCaja = () => {
    const confirmar = window.confirm(`¿Seguro que quieres cerrar caja?\nCorte total de hoy: $${dineroTotalDia} MXN`);
    if (confirmar) {
      setHistorialVentas([]);
      setDineroTotalDia(0);
      localStorage.removeItem("rojiblancas_ventas");
      localStorage.removeItem("rojiblancas_total");
      alert("Caja cerrada. Las ventas del día se archivaron.");
    }
  };

  const rellenarInventario = () => {
    if (window.confirm("¿Quieres restablecer el inventario a los valores iniciales?")) {
      setInventario(INVENTARIO_INICIAL);
      localStorage.setItem("rojiblancas_inventario", JSON.stringify(INVENTARIO_INICIAL));
    }
  };

  return (
    <main className="min-h-screen bg-black text-white p-4 select-none relative">
      <header className="flex justify-between items-center mb-6 border-b border-zinc-800 pb-3">
        <div>
          <h1 className="text-xl font-bold text-red-600">Micheladas Rojiblancas</h1>
          <p className="text-xs text-green-500 font-mono">● Sistema POS Pro</p>
        </div>
        <button onClick={() => router.push("/")} className="bg-zinc-800 text-xs px-3 py-1.5 rounded-xl font-bold">
          Bloquear
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* MENÚ */}
        <div className="lg:col-span-2">
          <h2 className="text-sm font-bold text-gray-400 mb-3 uppercase tracking-wider">Menú de Venta</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {MENU_ROJIBLANCAS.map((prod) => (
              <button
                key={prod.id}
                onClick={() => agregarAlCarrito(prod)}
                className={`${prod.color} active:scale-95 transition-transform p-4 rounded-xl flex flex-col justify-between h-24 text-left shadow-md`}
              >
                <span className="text-sm font-bold leading-tight drop-shadow">{prod.nombre}</span>
                <span className="text-lg font-black">${prod.precio}</span>
              </button>
            ))}
          </div>
        </div>

        {/* DETALLES DE CUENTA */}
        <div className="space-y-6">
          <div className="bg-zinc-900 p-4 rounded-2xl border border-zinc-800 flex flex-col justify-between min-h-[320px]">
            <div>
              <h2 className="text-sm font-bold text-red-500 uppercase tracking-wider mb-3 border-b border-zinc-800 pb-1">Cuenta Actual</h2>
              
              <div className="mb-4 bg-black p-2.5 rounded-xl border border-zinc-800">
                <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block mb-1">Mesero que atiende:</label>
                <select 
                  value={meseroSeleccionado}
                  onChange={(e) => setMeseroSeleccionado(e.target.value)}
                  className="w-full bg-zinc-900 text-white font-bold p-2 rounded-lg text-xs border border-zinc-800 focus:outline-none focus:border-red-600 cursor-pointer"
                >
                  {MESEROS.map((m, idx) => (
                    <option key={idx} value={m}>{m}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                {carrito.length === 0 ? (
                  <p className="text-zinc-500 text-xs text-center py-6">El carrito está vacío.</p>
                ) : (
                  carrito.map((item) => (
                    <div key={item.id} className="bg-black p-2 rounded-xl flex justify-between items-center text-xs">
                      <div className="flex-1 pr-2">
                        <p className="font-bold">{item.nombre}</p>
                        <p className="text-zinc-400">${item.precio} c/u</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <button onClick={() => restarDelCarrito(item.id)} className="bg-zinc-800 text-lg font-bold w-6 h-6 flex items-center justify-center rounded-lg text-red-500">-</button>
                        <span className="font-bold text-sm w-4 text-center">{item.cantidad}</span>
                        <button onClick={() => agregarAlCarrito(item)} className="bg-zinc-800 text-lg font-bold w-6 h-6 flex items-center justify-center rounded-lg text-green-500">+</button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-zinc-800">
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-bold text-gray-400">Total:</span>
                <span className="text-2xl font-black text-yellow-500">${totalCarrito}</span>
              </div>
              <button
                onClick={registrarCobro}
                disabled={carrito.length === 0}
                className="w-full bg-green-600 disabled:bg-zinc-800 disabled:text-zinc-600 font-bold py-3 rounded-xl text-sm uppercase shadow-lg"
              >
                💵 Cobrar Cuenta
              </button>
            </div>
          </div>

          {/* INSUMOS */}
          <div className="bg-zinc-900 p-4 rounded-2xl border border-zinc-800">
            <div className="flex justify-between items-center mb-3 border-b border-zinc-800 pb-1">
              <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Insumos (Almacén)</h2>
              <button onClick={rellenarInventario} className="text-[10px] text-blue-400 bg-blue-950 px-2 py-0.5 rounded border border-blue-900">Surtir</button>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className={`p-2 rounded-lg flex justify-between ${inventario.camarones <= 24 ? "bg-red-950 text-red-400 border border-red-800" : "bg-black text-zinc-300"}`}>
                <span>🦐 Camarón:</span> <span className="font-bold">{inventario.camarones} pz</span>
              </div>
              <div className={`p-2 rounded-lg flex justify-between ${inventario.vasos <= 10 ? "bg-red-950 text-red-400 border border-red-800" : "bg-black text-zinc-300"}`}>
                <span>🥤 Vasos:</span> <span className="font-bold">{inventario.vasos} pz</span>
              </div>
              <div className={`p-2 rounded-lg flex justify-between ${inventario.cervezas <= 6 ? "bg-red-950 text-red-400 border border-red-800" : "bg-black text-zinc-300"}`}>
                <span>🍺 Cerveza:</span> <span className="font-bold">{inventario.cervezas} pz</span>
              </div>
              <div className={`p-2 rounded-lg flex justify-between ${inventario.cervezasLata <= 6 ? "bg-red-950 text-red-400 border border-red-800" : "bg-black text-zinc-300"}`}>
                <span>🥫 Latas:</span> <span className="font-bold">{inventario.cervezasLata} pz</span>
              </div>
              <div className={`p-2 rounded-lg flex justify-between ${inventario.clamato <= 2 ? "bg-amber-950 text-amber-400 border border-amber-800" : "bg-black text-zinc-300"}`}>
                <span>🍅 Clamato:</span> <span className="font-bold">{inventario.clamato.toFixed(1)} L</span>
              </div>
              <div className={`p-2 rounded-lg flex justify-between ${inventario.azulito <= 5 ? "bg-amber-950 text-amber-400 border border-amber-800" : "bg-black text-zinc-300"}`}>
                <span>🔹 Azulito:</span> <span className="font-bold">{inventario.azulito.toFixed(1)} L</span>
              </div>
              <div className={`p-2 rounded-lg flex justify-between ${inventario.panteraRosa <= 5 ? "bg-amber-950 text-amber-400 border border-amber-800" : "bg-black text-zinc-300"}`}>
                <span>💗 Pantera:</span> <span className="font-bold">{inventario.panteraRosa.toFixed(1)} L</span>
              </div>
            </div>
          </div>

          {/* HISTORIAL */}
          <div className="bg-zinc-900 p-4 rounded-2xl border border-zinc-800">
            <div className="bg-black p-3 rounded-xl text-center flex justify-between items-center mb-4">
              <div>
                <p className="text-zinc-500 text-[10px] uppercase text-left">Vendido Hoy</p>
                <p className="text-2xl font-black text-green-400">${dineroTotalDia}</p>
              </div>
              <button onClick={cerrarCaja} disabled={dineroTotalDia === 0} className="bg-red-600/20 text-red-400 hover:bg-red-600/30 border border-red-900/50 font-bold px-3 py-2 rounded-xl text-xs uppercase">
                Cerrar Caja
              </button>
            </div>

            <h3 className="text-[11px] font-bold text-zinc-500 mb-2 uppercase tracking-wide">Historial (Detalle 🔍)</h3>
            <div className="space-y-1.5 max-h-32 overflow-y-auto pr-1 text-xs">
              {historialVentas.length === 0 ? (
                <p className="text-zinc-700 text-center py-4">No hay ventas registradas.</p>
              ) : (
                historialVentas.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => setVentaSeleccionada(v)}
                    className="w-full bg-zinc-950 hover:bg-black p-2 rounded-lg flex justify-between items-center border border-zinc-800 text-left"
                  >
                    <div>
                      <span className="text-[10px] bg-zinc-800 text-zinc-400 px-1.5 py-0.5 rounded mr-1.5 font-mono">{v.hora}</span>
                      <span className="text-zinc-400">Atendió: <strong>{v.mesero}</strong></span>
                    </div>
                    <span className="font-bold text-green-400">${v.total}</span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* MODAL TICKET WHATSAPP */}
      {ticketReciente && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl w-full max-w-sm text-center shadow-2xl">
            <span className="text-4xl">🎉</span>
            <h3 className="text-xl font-black mt-2 text-green-400">¡Venta Exitosa!</h3>
            <p className="text-zinc-400 text-xs mt-1">Total: <span className="text-yellow-500 font-bold">${ticketReciente.total} MXN</span></p>
            <p className="text-[11px] text-zinc-500">Registrado por: {ticketReciente.mesero}</p>
            
            <div className="mt-5 text-left">
              <label className="text-[11px] text-zinc-400 font-bold uppercase tracking-wider block mb-1.5">Número de Celular del Cliente:</label>
              <input
                type="tel"
                maxLength={10}
                placeholder="Ej. 5512345678 (10 dígitos)"
                value={telefonoCliente}
                onChange={(e) => setTelefonoCliente(e.target.value)}
                className="w-full bg-black border border-zinc-800 p-3 rounded-xl text-sm font-mono text-center tracking-widest text-green-400 focus:outline-none focus:border-green-600 transition-colors"
              />
            </div>

            <div className="space-y-2 mt-5">
              <button
                onClick={enviarTicketWhatsApp}
                className="w-full bg-emerald-600 hover:bg-emerald-700 font-bold py-3 rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-2"
              >
                🚀 Enviar Ticket a WhatsApp
              </button>
              <button
                onClick={() => setTicketReciente(null)}
                className="w-full bg-zinc-800 text-zinc-500 font-bold py-2 rounded-xl text-xs uppercase"
              >
                Siguiente venta
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL LUPA */}
      {ventaSeleccionada && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-zinc-900 border border-zinc-800 p-5 rounded-3xl w-full max-w-sm shadow-2xl">
            <div className="flex justify-between items-center border-b border-zinc-800 pb-2 mb-3">
              <div>
                <h3 className="font-bold text-sm text-zinc-400 uppercase">Orden ({ventaSeleccionada.hora})</h3>
                <p className="text-[10px] text-zinc-500">Atendió: {ventaSeleccionada.mesero}</p>
              </div>
              <button onClick={() => setVentaSeleccionada(null)} className="text-zinc-500 text-xl font-bold hover:text-white px-2">×</button>
            </div>

            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              {ventaSeleccionada.productos.map((p: any, i: number) => (
                <div key={i} className="bg-black p-2 rounded-xl flex justify-between text-xs">
                  <span><strong className="text-red-500">{p.cantidad}x</strong> {p.nombre}</span>
                  <span className="font-bold text-zinc-300">${p.precio * p.cantidad}</span>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-3 border-t border-zinc-800 flex justify-between items-center">
              <span className="text-xs text-zinc-500 font-bold">Total cobrado:</span>
              <span className="text-xl font-black text-green-400">${ventaSeleccionada.total} MXN</span>
            </div>

            <button
              onClick={() => {
                setTicketReciente(ventaSeleccionada);
                setVentaSeleccionada(null);
              }}
              className="w-full bg-zinc-800 text-zinc-300 text-xs font-bold py-2 rounded-xl mt-4 uppercase border border-zinc-700"
            >
              Reenviar Ticket
            </button>
          </div>
        </div>
      )}
    </main>
  );
}