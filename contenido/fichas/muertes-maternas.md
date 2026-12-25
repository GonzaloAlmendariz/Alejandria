---
en: maternal mortality ratio, rare events
simbolos: ["M", "B"]
alias: [razón de mortalidad materna, RMM, muerte materna, eventos raros, indicador con pocos casos, nacidos vivos]
preguntas: ["¿Cuál es la mortalidad materna del Perú?", "¿Por qué la mortalidad materna de una región sube y baja tanto?"]
respuesta: "Son las muertes por embarazo o parto por cada 100 mil nacidos vivos, unas 50 en el Perú. En una región son tan pocas que el azar la mueve mucho."
formula: |
  $$\text{razón}=\frac{\n{1}{M}}{\n{2}{B}}\cdot\n{3}{100\,000}$$
  1 arriba | muertes maternas del periodo
  2 abajo | nacidos vivos del mismo periodo
  3 abajo | para no escribir 0.0005
  lee | la razón son las muertes maternas entre los nacidos vivos, por cien mil.
figura: muertes-maternas
confunde:
  - [distritos-chicos, "**\"La región pasó de 30 a 80: el programa fracasó.\"** Es falso con esos datos. Pudieron ser 3 muertes un año y 8 el otro, y eso ocurre por azar."]
---
## La idea
Es uno de los indicadores más citados en salud. En el Perú fue de **49.9 por cada 100 mil nacidos vivos** en 2023 y 2024.

Se usa para evaluar regiones y gerentes, y ahí falla. Una región con 10 000 nacimientos al año espera unas **5 muertes.** Aunque todo siga igual, un año serán 3 y otro 8. La razón saltará de 30 a 80, y alguien escribirá un informe para explicarlo.

Con hechos tan raros, el número de casos varía cerca de su raíz: $\sqrt5\approx2.2$. Por eso **de 1 a 9 muertes es un año normal** para esa región.

**Qué se hace en la práctica:**

- Juntar tres o cinco años.
- Mirar algo más frecuente y cercano: partos atendidos, controles a tiempo, casos graves que se salvaron.
- Revisar cada muerte una por una. Con cinco casos se aprende más leyendo que promediando.

## Un ejemplo resuelto
Una región inventada, con 10 000 nacimientos al año:
:::anota
$$\frac{\n{1}{8}}{\n{2}{10\,000}}\cdot100\,000=\n{3}{80}$$
1 arriba | tres más que lo esperado
2 abajo | nacimientos de un año
3 abajo | parece una crisis
:::
**¿Qué tan raro es ver 8 o más cuando se esperan 5?** Ocurre 13 de cada 100 años, sin que nada empeore. Con cinco años juntos se esperarían 25, y llegar a 40 sí sería una señal: pasa menos de 1 vez en 100.

## Problemas
### Razón de una región
Hubo 6 muertes maternas y 15 000 nacidos vivos. ¿Cuál es la razón por 100 mil?
:::respuesta 40
Correcto.
:::
:::si 4
Es por cada 10 mil.
:::
:::pista
Divide y multiplica por cien mil.
:::
:::solución
$6/15\,000\cdot100\,000=40$.
:::
### Muertes que se esperan
Una región con 40 000 nacimientos tiene la misma razón que un país con 50 por 100 mil. ¿Cuántas muertes se esperan en el año?
:::respuesta 20
Correcto.
:::
:::si 2000
Tomaste 50 por cada mil.
:::
:::si 50
Es por cada 100 mil nacimientos y hay 40 mil.
:::
:::pista
¿Cuántos grupos de cien mil hay en 40 mil?
:::
:::solución
$40\,000\cdot50/100\,000=20$.
:::
### Dos años sin muertes
Una provincia con 1000 nacimientos al año no tuvo muertes maternas en dos años. ¿Qué se concluye?
:::opciones
- Casi nada: lo normal ahí es que no haya ninguna :: Correcto. Con esa cantidad se espera una muerte cada dos años.
- Que tiene la mejor atención del país :: Puede tenerla, pero esos ceros no lo prueban.
- Que hay subregistro :: Es posible y hay que verlo, pero el cero ya se explica con pocos nacimientos.
:::
:::pista
¿Cuántas muertes se esperan en 2000 nacimientos?
:::
:::solución
La primera. Con 50 por 100 mil, se espera una. Ver cero es muy común.
:::

## Cuándo no vale
- **Muertes mal clasificadas.** Un certificado que dice "paro" o "infección" esconde que la mujer estaba embarazada. La cifra puede subir porque se buscó mejor.
- **Nacidos vivos incompletos.** Si faltan nacimientos en el registro, la razón sale alta: ve [[nacimientos-registrados|registro de nacimientos]].
- **Como meta anual de una región.** Premia o castiga al azar.

## Para el informe
:::anota
"Entre 2021 y 2025 hubo {1:24 muertes maternas, 48 por cada 100 mil nacidos vivos}. {2:Las cifras de un solo año no se comparan, por ser muy pocos casos}."
1 arriba | el conteo y la razón, cinco años juntos
2 abajo | el aviso
:::

## Dónde leerlo
- <a href="https://www.saludarequipa.gob.pe/epidemiologia/ASIS/docs/indicadores/2025/nivel_nacional.pdf" target="_blank" rel="noreferrer">Indicadores nacionales de salud</a>, Gerencia Regional de Salud de Arequipa, con datos del Ministerio de Salud.
- Organización Panamericana de la Salud, <a href="https://www.paho.org/es/noticias/21-8-2026-peru-opsoms-trabajan-juntos-para-fortalecer-medicion-analisis-mortalidad-materna" target="_blank" rel="noreferrer">medición de la mortalidad materna en el Perú</a>, 2026.
