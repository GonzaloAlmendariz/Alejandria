---
en: what works, business formalization
simbolos: ["c", "Δ"]
alias: [qué funciona para formalizar, formalización de empresas, informalidad, negocios informales, licencia de funcionamiento, ventanilla única, business formalization, informal firms]
preguntas: ["¿Cómo se logra que los negocios se formalicen?", "¿Por qué no se formalizan si el trámite es gratis?"]
respuesta: "Informar y abaratar el trámite mueve poco a los negocios que ya existen. Muchos no ven qué ganan. La visita de un inspector mueve algo más."
formula: |
  $$\text{costo por negocio}=\frac{\n{1}{c}}{\n{2}{\Delta}}$$
  1 arriba | gasto por negocio visitado
  2 abajo | parte que se formaliza por eso
  lee | lo que cuesta cada negocio formalizado es el gasto por visita entre la parte que se formaliza gracias a ella.
figura: funciona-formalizar
confunde:
  - [costo-tramite, "Esa mide cuánto cuesta un trámite. Aquí se ve que abaratarlo no siempre atrae a quien está fuera."]
  - [impacto-regulatorio, "**\"Son informales porque no conocen el trámite.\"** Es falso en muchos casos. Lo conocen, y no ven qué ganan. La otra ficha pregunta si una norma conviene."]
---
## La idea
Una campaña de formalización suele ofrecer información, un trámite más corto y tasas gratis. Supone que los dueños quieren y no pueden. Los experimentos apuntan a otra cosa.

**En Belo Horizonte, Brasil,** se sortearon negocios informales en varios grupos:

| Qué recibió | Qué pasó |
|:--|:--|
| Un folleto que explica el trámite | Nada |
| Trámite gratis y contador gratis por un año | Nada, y quizá algo menos de registros |
| Visita de un inspector | Se registraron 3 de cada 100 más |

No a todos los del último grupo les llegó la visita. Entre quienes sí la recibieron por el sorteo, el aumento fue de 21 a 27 puntos.

**En Sri Lanka,** la información tampoco movió nada. Pagarles por registrarse, sí. Después, la mayoría no ganó más por ser formal.

**En Lima,** se ofreció información y el reembolso de los costos de la licencia municipal. Se registró cerca de una cuarta parte.

**Qué dice todo junto.** Para un negocio de una persona, ser formal cuesta todos los años y da poco a cambio. Las reformas que simplifican el trámite sirven más a quien va a abrir un negocio que a quien ya lo tiene.

La cuenta usa $c$, el gasto por cada negocio que se visita, y $\Delta$, la parte que se formaliza gracias a eso.

## Un ejemplo resuelto
Una municipalidad inventada visita 5000 negocios, a 60 soles cada uno. Se formalizan 3 de cada 100 más:
:::anota
$$\frac{\n{1}{60}}{\n{2}{0.03}}=2000$$
1 arriba | soles por visita
2 abajo | tres de cada cien
:::
Son 150 negocios a **2000 soles cada uno**. Si pagan 180 soles de tasa al año, recuperar el gasto toma 11 años. Muchos habrán cerrado antes.

**Por eso se elige a quién visitar.** En negocios con varios empleados, cada formalización trae más y protege a más gente.

## Problemas
### Costo por negocio
Una campaña gasta 45 soles por negocio y formaliza a 5 de cada 100 que no lo habrían hecho. ¿Cuántos soles cuesta cada uno?
:::respuesta 900
Correcto.
:::
:::si 2.25
Multiplicaste. Se divide entre la parte que cambió.
:::
:::si 9
Dividiste entre 5. Son 5 de cada 100, o 0.05.
:::
:::pista
Para lograr 5 hay que pagar 100 visitas.
:::
:::solución
$45/0.05=900$.
:::
### Lo que hay que descontar
En una campaña se registran 80 de 1000 negocios contactados. En un grupo igual sin campaña, 30 de 1000. Costó 20 000 soles. ¿Cuántos soles costó cada negocio formalizado gracias a ella?
:::respuesta 400
Correcto.
:::
:::si 250
Contaste los 80. Treinta se habrían registrado igual.
:::
:::si 20
Es el costo por negocio contactado.
:::
:::pista
¿Cuántos se deben a la campaña?
:::
:::solución
$20\,000/(80-30)=400$.
:::
### Una meta de 10 000 negocios
Un ministerio quiere formalizar a 10 000 vendedores en un año con ferias informativas. ¿Qué le dices?
:::opciones
- Que la información sola no movió registros donde se probó, y que primero hay que ver qué ganaría cada vendedor :: Correcto. Si no gana nada, no se registra, o deja de pagar al año siguiente.
- Que haga más ferias :: Más de lo que no movió nada.
- Que sancione a todos :: Mueve registros, y puede cerrar el único ingreso de una familia.
:::
:::pista
¿Qué recibe a cambio un vendedor formal?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Registrarse no es seguir formal.** Se vuelve a mirar al año siguiente.
- **La inspección tiene un costo que no se ve:** puede dar lugar a cobros indebidos.
- **Un beneficio nuevo cambia la cuenta.** Si ser formal abre la puerta a venderle al Estado, algunos sí ganan.

## Para el informe
:::anota
"Donde se probó, {1:la información y el trámite gratis casi no movieron registros}. {2:Las inspecciones lograron 3 de cada 100}. {3:Proponemos concentrarse en negocios con empleados}, donde formalizar cambia más."
1 arriba | lo que se suele ofrecer
2 abajo | poco, y más
3 abajo | a quién conviene llegar
:::

## Dónde leerlo
- De Andrade, Bruhn y McKenzie, <a href="https://openknowledge.worldbank.org/bitstreams/aa8014e7-0b39-54cc-a9a6-d063746c6bfb/download" target="_blank" rel="noreferrer">experimento de Belo Horizonte</a>, en inglés. Resume también lo hallado en Sri Lanka y en Lima.
