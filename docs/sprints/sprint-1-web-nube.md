# Sprint 1 · TXIRBIL en la nube
**Semanas 2–3** · Bloque de evaluación: **Web publicada (15 %)**

## 🎯 Objetivo
Crear la web de TXIRBIL (portada, menú y máquinas) y una página que explique **qué servicios en la nube usa este proyecto**.

## 📚 Conceptos
- **Modelos de servicio cloud**, explicados con un ejemplo de taller:
  - **IaaS** (infraestructura): te alquilan la nave y las máquinas, y tú pones todo lo demás.
  - **PaaS** (plataforma): te dan el taller montado, y tú solo traes tus planos (tu código).
  - **SaaS** (software): compras la pieza terminada; solo la usas.
- **Nube pública, privada e híbrida**.
- **Ventajas** (acceso desde cualquier sitio, sin comprar servidores, copias automáticas) e **inconvenientes** (dependes de Internet y del proveedor, y tus datos están fuera).

## ✅ Tareas
1. **Portada** de TXIRBIL: quiénes somos, qué fabricamos, sectores y foto o imagen del taller. Puedes generar la imagen con IA e indicarlo.
2. **Menú** en todas las páginas: Inicio · La nube · Partes · Máquina conectada · Tecnologías · Propuesta. Crea las páginas que falten vacías, con su título.
3. Sección **«Nuestras máquinas»** con una tarjeta por máquina (`datos/maquinas.csv`).
4. Página **`nube.html`** («La nube en TXIRBIL»):
   - Qué es la nube, explicado con tus palabras y un dibujo o esquema.
   - IaaS, PaaS y SaaS con un ejemplo del taller cada uno.
     - **Tabla de los servicios que usamos en este proyecto**: GitHub, GitHub Pages, Codespaces, Copilot, Google Forms y Google Sheets. Para cada uno: para qué lo usamos, modelo (IaaS, PaaS o SaaS), si es gratis o de pago y qué pasaría si dejara de funcionar.
     - 3 ventajas y 3 inconvenientes de la nube **para TXIRBIL**.
5. Comprobar que la web se ve bien en el móvil.

### Prompts sugeridos
```
Crea un menú igual en todas las páginas con estos enlaces: [lista].
Crea las páginas que falten con la misma cabecera y pie, y solo un título.
En el móvil, el menú debe abrirse con un botón de hamburguesa.
```
```
Crea nube.html con una tabla de servicios cloud. Columnas: servicio, para qué lo usamos,
modelo (IaaS/PaaS/SaaS), precio y qué pasa si falla. Filas: [lista]. Que se vea bien en el móvil.
```

## 📦 Entregables
- [ ] Portada, menú y máquinas publicados
- [ ] Página «La nube en TXIRBIL» completa
- [ ] Al menos 5 commits con buenos mensajes
- [ ] Diario actualizado

## 📊 Rúbrica (15 puntos)
| Criterio | Insuficiente (0–1) | Suficiente (2) | Notable (2,5) | Excelente (3) |
|---|---|---|---|---|
| **Publicación** | No está publicada | Publicada con fallos | Publicada y funcionando | Además, con commits frecuentes y bien explicados |
| **Portada y máquinas** | Plantilla sin cambiar | Poco contenido | Completa | Atractiva y bien adaptada a TXIRBIL |
| **Menú y estructura** | Sin menú | Menú incompleto | Menú igual en todas las páginas | Además, funciona bien en el móvil |
| **Conceptos cloud** | Mal explicados o copiados | Explicados de forma básica | IaaS, PaaS y SaaS con ejemplos correctos | Ejemplos propios del taller, muy claros |
| **Tabla de servicios** | No hay | Incompleta | Completa y correcta | Además, ventajas e inconvenientes razonados para TXIRBIL |
