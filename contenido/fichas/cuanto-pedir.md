---
en: newsvendor model, critical ratio
simbolos: ["f", "s"]
alias: [modelo del vendedor de periódicos, newsvendor model, critical ratio, cuánto producir, sobrantes y faltantes, producto de temporada, cuántas raciones preparar]
preguntas: ["¿Cuánto preparo si no sé cuánto se venderá?", "¿Conviene que sobre o que falte?"]
respuesta: "No se prepara el promedio. Si que falte cuesta más que que sobre, se prepara de más. La fórmula dice con qué probabilidad debe alcanzar."
formula: |
  $$\text{que alcance con probabilidad}=\frac{\n{1}{f}}{f+\n{2}{s}}$$
  1 arriba | lo que se pierde por cada uno que falta
  2 abajo | lo que se pierde por cada uno que sobra
  lee | la probabilidad de que alcance es lo que cuesta que falte, entre la suma de lo que cuesta que falte y que sobre.
figura: cuanto-pedir
confunde:
  - [esperanza, "**\"Se prepara lo que se vende en promedio.\"** Es falso. Con el promedio falta la mitad de las veces. Eso solo conviene si faltar y sobrar cuestan igual."]
  - [pedido-optimo, "Ahí el producto se guarda y se vuelve a pedir. Aquí lo que sobra pierde valor."]
---
## La idea
Una panadería prepara panetones para Navidad. No sabe cuántos venderá y no podrá hacer más. Si faltan, pierde ventas. Si sobran, los remata en enero.

- $f$ | **falta** | la ganancia que se pierde por cada cliente que no encuentra |
- $s$ | **sobra** | lo que se pierde por cada uno rematado |

**Se agrega uno más mientras convenga.** El siguiente panetón gana $f$ si se vende y pierde $s$ si no. Conviene agregarlo hasta que las dos cosas se compensen, y eso ocurre cuando la probabilidad de que alcance es $f/(f+s)$.

Con esa probabilidad se busca la cantidad en la distribución de lo que se podría vender.

**Sirve también donde nadie gana dinero:** raciones de un comedor, dosis para una campaña, camas, formularios. Ahí $f$ es lo grave que es que alguien se quede sin nada.

## Un ejemplo resuelto
Datos inventados. Hacer un panetón cuesta 20 soles, se vende a 32 y en enero se remata a 14. Si falta uno se pierden 12. Si sobra, 6:
:::anota
$$\frac{\n{1}{12}}{12+\n{2}{6}}=0.67$$
1 arriba | $32-20$
2 abajo | $20-14$
:::
Tiene que alcanzar en dos de cada tres años. Si las ventas rondan los 500, con una desviación de 100, y siguen una curva normal, ese punto está 0.43 desviaciones encima: $500+0.43\cdot100=543$.

Preparar 543 y que sobren casi siempre no es un error. Es lo que conviene.

## Problemas
### Probabilidad buscada
Un menú cuesta 5 soles y se vende a 8. Lo que sobra se bota. ¿Con qué probabilidad debe alcanzar?
:::respuesta 0.375
Correcto. Sale menos de la mitad: conviene que a veces falte.
:::
:::si 0.625
Pusiste arriba lo que cuesta que sobre.
:::
:::si 0.6
Dividiste 3 entre 5. Abajo va la suma.
:::
:::pista
Faltar cuesta 3 y sobrar cuesta 5.
:::
:::solución
$3/(3+5)=0.375$.
:::
### Raciones de un comedor
Llegan en promedio 200 personas, con una desviación de 40 y una curva normal. Se quiere que alcance 80 % de los días, que son 0.84 desviaciones. ¿Cuántas raciones se preparan?
:::respuesta 234
Correcto.
:::
:::si 200
Es el promedio: faltaría la mitad de los días.
:::
:::si 166
Restaste. Para que alcance más seguido se prepara más.
:::
:::pista
Promedio más 0.84 desviaciones.
:::
:::solución
$200+0.84\cdot40=233.6$.
:::
### Registro de ventas
Para estimar cuánto se pedirá, la panadería usa sus ventas de los últimos años. Dos de ellos se acabó todo. ¿Qué pasa?
:::opciones
- Las ventas quedan por debajo de lo que la gente quería :: Correcto. Quien llegó tarde no aparece en el registro. Preparar según él repite la falta.
- Nada, las ventas son lo que se demandó :: Solo si nunca se acabó.
- Se exagera lo que la gente quería :: Es al revés.
:::
:::pista
¿Qué registra la caja cuando ya no hay?
:::
:::solución
La primera. Se anota a qué hora se acabó o cuántos preguntaron.
:::

## Cuándo no vale
- **Si se puede reponer a media temporada,** conviene empezar con menos.
- **Si quien no encuentra no vuelve,** que falte cuesta mucho más que una venta.
- **Si solo hay datos de tres años,** la curva es una suposición. Se prueba con otras.
- **Con decisiones de vida o muerte** no se mide solo en soles.

## Para el informe
:::anota
"Se recomienda preparar 543, {1:más que el promedio de 500}, porque que falte uno cuesta el doble que que sobre. {2:Sobrará en dos de cada tres años}."
1 arriba | por qué no el promedio
2 abajo | avisado antes, para que no parezca un error
:::

## Dónde leerlo
- MIT, curso de cadenas de abastecimiento, <a href="https://ocw.mit.edu/courses/15-772j-d-lab-supply-chains-fall-2014/6952be57b43aa185119c6f114908bcc5_MIT15_772JF14_Newsboy.pdf" target="_blank" rel="noreferrer">The newsboy problem</a>, en inglés. La regla y ejemplos con una tienda de regalos y una de zapatos.
