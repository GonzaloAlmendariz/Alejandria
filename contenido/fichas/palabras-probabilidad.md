---
en: verbal probabilities, communicating uncertainty
simbolos: []
alias: [probable, muy probable, comunicar incertidumbre, palabras de probabilidad, riesgo relativo y absoluto, verbal probability, communicating uncertainty]
preguntas: ["¿Escribo \"es probable\" o pongo el número?", "Si digo que no estoy seguro, ¿pierdo credibilidad?"]
respuesta: "Cada lector entiende otro número con \"probable\". Se escribe la palabra junto a su número. Dar un rango casi no baja la confianza. Un \"podría variar\" sin cifra, sí."
confunde:
  - [presentar-efecto, "Ahí se cuida cómo se cuenta cuánto cambió algo. Aquí, cómo se cuenta lo que no se sabe."]
  - [valor-p, "**\"Hay 95 % de probabilidad de que la hipótesis sea cierta.\"** Un valor p no dice eso, por muy bien redactado que esté."]
---
## La idea
"Es probable que la demanda baje." Un lector entiende 55 %. Otro, 90 %. Los dos creen haber entendido lo mismo.

**La palabra con su número.** En un experimento, la gente interpretó dentro del rango previsto el 32 % de las veces cuando solo leía la palabra. Con el número al lado, el 66 %. Poner la equivalencia en un anexo ayudó poco: casi nadie la busca.

Se puede fijar una escala al comienzo del informe y respetarla:

| Se escribe | Quiere decir |
|:--|:--|
| Casi seguro | 95 % o más |
| Muy probable | de 80 a 95 % |
| Probable | de 60 a 80 % |
| Tan probable como no | de 40 a 60 % |
| Poco probable | de 20 a 40 % |
| Muy poco probable | menos de 20 % |

Es una propuesta de esta ficha. Hay otras con otros cortes, y por eso el número va siempre.

**Decir lo que no se sabe no cuesta credibilidad, si se dice con números.** En cinco experimentos con cifras como el desempleo, un rango numérico casi no bajó la confianza en el dato y nada la confianza en quien lo daba. Una frase como "podría ser algo mayor o menor" la bajó mucho más.

**Un porcentaje de un porcentaje confunde.** "El riesgo sube 50 %" suena enorme. Si pasa de 4 a 6 de cada 100, son 2 personas más por cada 100. Se dan los dos números de partida.

## Un ejemplo resuelto
Una simulación dice que el campo se pasa del presupuesto en 23 de cada 100 corridas.

| Versión | Problema |
|:--|:--|
| "Podría pasarse del presupuesto" | Todo podría. No ayuda a decidir |
| "Es poco probable que se pase" | ¿Cuánto es poco? |
| "Es poco probable que se pase (cerca de 1 de cada 4 veces)" | Se entiende y se puede planear |
| "La probabilidad de pasarse es 23.41 %" | Promete una precisión que no hay |

La tercera es la buena. Y se agrega la otra cara: "Alcanza 3 de cada 4 veces". Decir solo el lado malo o solo el bueno cambia lo que se decide.

## Problemas
### Riesgo que sube 50 %
De cada 100 hogares, 4 abandonan el programa. Con el nuevo requisito, el abandono sube 50 %. ¿Cuántos de cada 100 abandonarían?
:::respuesta 6
Correcto. Son 2 más de cada 100.
:::
:::si 54
Sumaste 50 puntos. Es un 50 % de los 4.
:::
:::si 2
Esos son los que se agregan.
:::
:::pista
La mitad de 4 es 2.
:::
:::solución
$4\times1.5=6$. Se escribe: "pasaría de 4 a 6 de cada 100".
:::
### Frase para la directora
Una encuesta da 48 % con un margen de 3 puntos. ¿Cuál es la mejor frase?
:::opciones
- "El 48 % aprueba, y el valor real estaría entre 45 y 51 %" :: Correcto. Da el dato y lo que no se sabe, con números.
- "Cerca de la mitad aprueba, aunque la cifra podría variar" :: "Podría variar" no dice cuánto y resta confianza.
- "El 48 % aprueba" :: Si después otra encuesta da 50 %, parecerá que alguien se equivocó.
:::
:::pista
¿Cuál permite saber si 50 % sería una sorpresa?
:::
:::solución
La primera. El rango puede ir en la frase o en la línea de abajo, siempre cerca del número.
:::
### Una vez en cien años
Un informe dice que una zona se inunda "una vez cada cien años". Se inundó hace tres. El alcalde entiende que faltan 97. ¿Cómo se escribe?
:::opciones
- "Cada año hay 1 % de probabilidad de inundación, también el que viene" :: Correcto. La probabilidad se repite cada año y no espera turno.
- "Una vez cada cien años, en promedio" :: Es cierto y se sigue leyendo como un calendario.
- "Es muy poco probable que se inunde" :: En 30 años, la probabilidad es de 1 en 4.
:::
:::pista
¿Qué necesita saber para el próximo año?
:::
:::solución
$1-0.99^{30}=26\,\%$ en treinta años. Ese es el número que sirve para decidir dónde construir.
:::

## Cuándo no vale
- **Si nadie puede ponerle un número,** no se inventa. Se dice qué se sabe, qué falta y quién podría averiguarlo.
- **Con lectores que no usan porcentajes,** "1 de cada 4" se entiende mejor que "25 %".
- **Los experimentos citados** se hicieron sobre todo en el Reino Unido y Estados Unidos.

## En R
```r
c(4 * 1.5, 1 - .99^30)                                                   # 6 y 0.26
```

## Para el informe
"En este informe, 'probable' quiere decir entre 60 y 80 %. La primera vez que aparece cada palabra se pone su número."

## Dónde leerlo
<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6469752/" target="_blank" rel="noreferrer">El experimento con palabras y números</a> y <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7149229" target="_blank" rel="noreferrer">el que midió la confianza</a>, los dos abiertos y en inglés.
