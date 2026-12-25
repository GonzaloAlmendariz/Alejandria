---
en: contract splitting
simbolos: ["k", "L"]
alias: [fraccionamiento, partir una compra, contract splitting, compras divididas, fraccionar contrataciones]
preguntas: ["¿Cómo detecto fraccionamiento?", "¿Cuándo dos compras son en realidad una?"]
respuesta: "Se suman las compras del mismo objeto dentro de un año. Si juntas pasan el límite y por separado no, hay que revisar si se dividieron para evitarlo."
formula: |
  $$\n{1}{m_1+m_2+\dots+m_k}>\n{2}{L}$$
  1 abajo | compras del mismo objeto en el año
  2 arriba | monto que obliga a convocar
  lee | la suma de las k compras del mismo objeto pasa el límite.
figura: compras-partidas
confunde:
  - [bajo-umbral, "Cuenta compras justo debajo del límite, una por una. Una compra partida en cinco pedazos chicos no aparece ahí."]
---
## La idea
Una oficina compra laptops por 30 mil soles en marzo, 28 en mayo y 25 en agosto. Ninguna pasa el límite de 44 mil. **Juntas suman 83.** Si en enero ya se sabía que hacían falta todas, era una sola compra.

La ley peruana de contrataciones prohíbe dividir una compra para evitar el procedimiento que le toca. La cuenta es una suma. **Lo difícil es decidir qué se suma,** y eso se fija antes de mirar los nombres:

- **Mismo objeto.** Laptops con laptops, no con sillas.
- **Mismo periodo.** Un año.
- **Misma oficina** que tenía la necesidad.
- **Con cualquier proveedor.** Repartir entre tres empresas también es dividir.

## Un ejemplo resuelto
Se agrupan las compras de un año por objeto. Datos inventados, en miles de soles y con un límite de 44:

| Objeto | Compras | Suma | La mayor |
|---|---|---|---|
| Laptops | 30, 28, 25 | 83 | 30 |
| Refrigerios | 3, 4, 3, 5, 4 | 19 | 5 |
| Consultoría | 43, 43 | 86 | 43 |
| Pintura | 60 | 60 | 60 |

:::anota
$$\n{1}{30+28+25}=83>\n{2}{44}$$
1 abajo | ninguna pasa por separado
2 arriba | el límite
:::
Salen dos grupos por revisar: **laptops y consultoría.** Los refrigerios no llegan al límite ni juntos. La pintura lo pasó y se convocó.

La consultoría son dos pagos de 43 a la misma persona, en meses seguidos. Hay que leer los dos encargos: si el segundo continúa el primero, era uno solo.

## Problemas
### Cuántas señales
El límite es 44. Las compras por objeto fueron: papel 20, 15 y 12; toldos 50; impresoras 22 y 20. ¿Cuántos objetos pasan el límite solo al sumar?
:::respuesta 1
Correcto.
:::
:::si 2
Contaste los toldos. Esa compra pasó el límite sola, así que debió convocarse.
:::
:::si 3
Las impresoras suman 42 y no llegan.
:::
:::pista
Suma cada objeto y mira también su compra mayor.
:::
:::solución
Papel: 47, y ninguna pasa sola. Toldos: pasa sola. Impresoras: 42, no llega.
:::
### Monto por revisar
En un año hubo compras de uniformes por 25, 18 y 21 mil soles, y de tinta por 9 y 8 mil. El límite es 44. ¿Cuántos miles de soles hay que revisar?
:::respuesta 64
Correcto.
:::
:::si 81
Sumaste la tinta. Junta llega a 17 y no pasa.
:::
:::pista
¿Qué objeto pasa el límite?
:::
:::solución
Los uniformes: $25+18+21=64$.
:::
### Una emergencia
Una posta compró mascarillas en febrero por 30 mil. En julio hubo un brote y compró otras 35 mil. Juntas pasan el límite. ¿Es fraccionamiento?
:::opciones
- No parece: la segunda no se podía prever :: Correcto. La suma avisa y el expediente decide.
- Sí, porque suman más que el límite :: La suma es una señal. Falta ver si se sabía desde el inicio.
- No, porque fueron meses distintos :: Que pasen meses no basta. Importa si la necesidad ya se conocía.
:::
:::pista
¿En febrero se sabía lo de julio?
:::
:::solución
La primera. Se anota la causa y el documento que la respalda.
:::

## Cuándo no vale
- **Objetos mal escritos.** "Laptop", "computadora portátil" y "equipo de cómputo" quedan en grupos distintos. Antes hay que unir nombres.
- **Compras que la ley deja fuera.** Las que se hacen por catálogo electrónico tienen su propia regla.
- **Necesidades nuevas.** Un programa que crece a mitad de año compra otra vez con razón.

## Para el informe
:::anota
"Dos objetos {1:pasan el límite solo al sumar las compras del año}: laptops y consultoría. {2:Se recomienda leer los expedientes antes de concluir}."
1 arriba | la regla, dicha
2 abajo | es una señal
:::

## Dónde leerlo
- <a href="https://leyes.congreso.gob.pe/Documentos/2021_2026/ADLP/Texto_Consolidado/32069-TXM.pdf" target="_blank" rel="noreferrer">Ley 32069</a>, artículo 50: prohibición de fraccionar y sus excepciones. Conviene leer el texto vigente antes de citarla.
