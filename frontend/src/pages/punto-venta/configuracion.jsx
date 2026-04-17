import React, { useState } from "react";

function Configuracion() {
  const [formato, setFormato] = useState("Excel");

  const exportarDatos = async () => {
    try {
      const response = await fetch("/api/backup/export", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ format: formato }),
      });

      if (!response.ok) throw new Error("Error exportando respaldo");

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `backup.${formato.toLowerCase()}`;
      a.click();
    } catch (error) {
      console.error(error);
      alert("No se pudo exportar el respaldo");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Configuración del Punto de Venta</h2>

      <div style={{ marginTop: "20px" }}>
        <label>Formato de exportación: </label>
        <select value={formato} onChange={(e) => setFormato(e.target.value)}>
          <option value="Excel">Excel</option>
          <option value="PDF">PDF</option>
        </select>
        <button onClick={exportarDatos} style={{ marginLeft: "10px" }}>
          Exportar
        </button>
      </div>
    </div>
  );
}

export default Configuracion;
