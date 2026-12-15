# TXIRBIL Mecanizados S.L. · Taller Conectado
### Dosier para el alumnado · Digitalización, 2ª evaluación (Grado Medio de Mecanizado)

> Empresa ficticia creada para clase. *Txirbil* significa «viruta» en euskera.

## 1. La empresa
TXIRBIL es un **taller de mecanizado de precisión** de Bizkaia con 34 personas. Fabrica piezas a plano para otras empresas: ejes, casquillos, bridas, piñones, soportes… para sectores como el eólico, el ferroviario o el aeronáutico.

| Código | Máquina | Año |
|---|---|---|
| TC-01 | Torno CNC 2 ejes | 2012 |
| TC-02 | Torno CNC con herramienta motorizada | 2019 |
| TC-03 | Torno CNC de cabezal móvil | 2021 |
| CM-01 | Centro de mecanizado vertical 3 ejes | 2015 |
| CM-02 | Centro de mecanizado vertical 3 ejes | 2020 |
| CM-03 | Centro de mecanizado 5 ejes | 2009 |
| RE-01 | Rectificadora cilíndrica CNC | 2014 |
| FC-01 | Fresadora convencional | 1998 |

## 2. Tú en TXIRBIL
Has entrado en TXIRBIL como **aprendiz de mecanizado** (formación dual). La directora de operaciones, **Amaia Larrea**, sabe que tu generación se maneja bien con la tecnología y te hace un encargo:

> *«Queremos digitalizar el taller, pero no sabemos por dónde empezar. Necesito una web que explique a la plantilla qué es la nube y las tecnologías digitales, que sustituya los partes de papel y que nos enseñe los datos de las máquinas que hemos conectado. Al final, quiero que me propongas qué tecnologías comprar.»*

## 3. Los problemas del taller
1. **Partes de trabajo en papel**: se pierden, tienen letra ilegible y alguien tiene que pasarlos a ordenador.
2. **Nadie ve los datos en tiempo real**: cuántas piezas llevamos hoy, cuántas malas, qué incidencias hay…
3. **Averías por sorpresa**: el **3 de noviembre de 2026, el torno TC-02 se averió** en mitad del turno de tarde (rodamiento del husillo). Estuvo parado más de un día y se retrasaron pedidos.
4. **Poca formación digital**: mucha gente de la plantilla no sabe qué es «la nube», el «IoT» o la «Industria 4.0».
5. **Ordenadores viejos y sin copias de seguridad**: si se estropea el ordenador de la oficina, se pierde todo.

## 4. La prueba piloto IoT
En octubre de 2026, TXIRBIL instaló **sensores en dos máquinas**: el torno **TC-02** y el centro de mecanizado **CM-02**. Cada 10 minutos envían a la nube:

| Dato | Qué mide |
|---|---|
| `estado` | Trabajando / Parada / Alarma / Averiada |
| `rpm` | Revoluciones del husillo |
| `temperatura_husillo_c` | Temperatura del husillo (°C) |
| `vibracion_mm_s` | Vibración (velocidad eficaz en mm/s) |
| `consumo_kw` | Potencia eléctrica consumida |
| `contador_piezas` | Piezas fabricadas acumuladas |

Tienes todos los datos del 5 de octubre al 13 de noviembre de 2026 en `datos/sensores_maquinas.csv`.

**Semáforo de vibración** (manual del fabricante):
- 🟢 verde < 2,8 mm/s: bien.
- 🟡 amarillo 2,8–7,1 mm/s: vigilar y planificar una revisión.
- 🔴 rojo > 7,1 mm/s: parar la máquina y revisarla.

> **La gran pregunta de Amaia:** *¿Podríamos haber evitado la avería del TC-02 si alguien hubiera mirado los datos?*

## 5. Lo que tiene que tener la web
| Sección | Contenido |
|---|---|
| **Portada** | Presentación de TXIRBIL y del proyecto |
| **La nube en TXIRBIL** | Qué es la nube, tipos de servicio y qué servicios usamos |
| **Partes de trabajo** |  |Formulario en la nube, código QR para la tablet y tabla con los últimos partes
| **Máquina conectada** | Gráficos de los sensores, semáforo y análisis de la avería |
| **Tecnologías habilitadoras** | Fichas de las tecnologías de la Industria 4.0 aplicadas al mecanizado |
| **Propuesta** | Qué tecnologías recomiendas comprar a TXIRBIL, en qué orden y cuánto cuestan |
