---
en: complaint data, reporting propensity
simbolos: []
alias: [quejas, reclamos, libro de reclamaciones, buzón de sugerencias, línea de denuncias, central de reclamos, propensión a quejarse, complaints data]
preguntas: ["¿Más reclamos significa peor servicio?", "¿Cuántos problemas hay detrás de cada queja?"]
respuesta: "Una queja cuenta dos cosas: que hubo un problema y que alguien se animó a reclamar. Para comparar lugares hay que saber qué parte de los afectados reclama."
formula: |
  $$P=\frac{\n{1}{Q}}{\n{2}{r}}$$
  1 arriba | quejas recibidas
  2 abajo | parte de los afectados que se queja
  lee | los problemas son las quejas divididas entre la parte que reclama.
figura: quejas-dato
confunde:
  - [captura-esfuerzo, "**\"El distrito con menos quejas es el mejor atendido.\"** Es falso: quizás ahí nadie espera que le respondan. En la otra ficha el hallazgo depende de cuánto busca la entidad. Aquí depende de cuánto reclama la gente."]
---
## La idea
Una empresa de agua recibe 300 quejas de un distrito rico y 40 de uno pobre. ¿Dónde el servicio es peor? **Con las quejas solas no se sabe.** Para reclamar hay que notar el problema, saber dónde ir, tener tiempo y creer que sirve.

**Pasa en todas partes.** En Nueva York, un estudio comparó las quejas por falta de calefacción con lo que se esperaba por el estado de cada edificio. En 14 de cada 100 edificios se esperaba un problema y no hubo quejas. Estaban sobre todo en barrios con menos ingresos y con más gente que habla poco inglés.

**Las quejas sirven para mucho:**
- **Encontrar un problema concreto:** una dirección, una fecha, un medidor.
- **Notar un cambio brusco.** Si en una semana pasan de 10 a 90, algo se rompió.
- **Saber qué molesta,** con las palabras de la gente.

**No sirven para medir cuánto ni para comparar lugares,** salvo que se sepa qué parte reclama. Eso se pregunta en una encuesta: "¿tuvo un corte el último mes?, ¿lo reclamó?".

**En el Perú,** los negocios tienen que llevar un libro de reclamaciones. Desde la Ley 31435, de 2022, responden en 15 días hábiles, sin prórroga.

## Un ejemplo resuelto
Son datos inventados. Una encuesta preguntó en dos distritos quién tuvo cortes y quién reclamó:

| Distrito | Quejas | Reclama | Problemas |
|---|--:|--:|--:|
| Norte | 300 | 30 % | 1000 |
| Sur | 40 | 2 % | 2000 |

:::anota
$$\frac{\n{1}{40}}{\n{2}{0.02}}=2000$$
1 arriba | quejas del sur
2 abajo | reclaman 2 de cada 100
:::
**El sur tiene el doble de problemas y la séptima parte de las quejas.** Si las cuadrillas van donde se reclama, van al norte.

**La cifra es frágil.** Si en el sur reclamara el 1 % serían 4000 problemas, y con el 3 %, 1333. Se da como orden de magnitud.

## Problemas
### Problemas detrás de las quejas
Un hospital recibió 30 quejas por maltrato en un mes. En una encuesta, el 5 % de quienes sufrieron maltrato dijo haberse quejado. ¿Cuántos casos hubo, más o menos?
:::respuesta 600
Correcto.
:::
:::si 1.5
Multiplicaste. Las quejas son solo una parte de los casos.
:::
:::si 150
Dividiste entre 0.20. El 5 % es 0.05.
:::
:::pista
$30/0.05$.
:::
:::solución
$$\frac{30}{0.05}=600$$
:::
### Dos oficinas
La oficina A recibe 40 quejas y ahí reclama el 8 % de los afectados. La B recibe 60 y reclama el 20 %. ¿Cuántas veces más problemas tiene A que B?
:::respuesta 1.67 0.01
Correcto: 500 contra 300.
:::
:::si 0.67
Esa es la razón entre las quejas. Falta ver cuántos reclaman.
:::
:::si 2.5
Esa es la razón entre las partes que reclaman.
:::
:::pista
Calcula los problemas de cada una.
:::
:::solución
$$\frac{40/0.08}{60/0.20}=\frac{500}{300}=1.67$$
:::
### Las quejas bajaron
Una entidad quitó el buzón de la entrada y puso un formulario en su página. Las quejas bajaron 60 %. La gerencia lo presenta como mejora del servicio. ¿Qué se responde?
:::opciones
- Que cambió la manera de quejarse, y no se puede separar de una mejora :: Correcto. Se puede preguntar en una encuesta a la salida, antes y después de un cambio así.
- Que el servicio mejoró 60 % :: Aun sin cambiar el buzón, menos quejas no se traducen así en menos problemas.
- Que el servicio empeoró :: Tampoco se sabe. Las quejas dejaron de ser comparables.
:::
:::pista
¿Es igual de fácil quejarse ahora?
:::
:::solución
La primera. Una entidad que facilita quejarse va a recibir más, y eso no la hace peor.
:::

## Cuándo no vale
- **La parte que reclama también es estimada.** Sale de una encuesta, con su margen y con olvidos.
- **Una persona, muchas quejas.** Se cuentan personas o direcciones, y no llamadas.
- **Quejas de cosas distintas.** Se reclama más por un cobro que por una mala cara. La parte que reclama se calcula por tipo.
- **Quejas sin problema.** Algunas no proceden. Se revisa una muestra.

## En R
```r
quejas <- c(norte = 300, sur = 40); reclama <- c(0.30, 0.02)
quejas / reclama                            # 1000 2000
round(40 / c(0.01, 0.03))                   # 4000 1333
round((40 / 0.08) / (60 / 0.20), 2)         # 1.67
```

## Para el informe
:::anota
"Se recibieron {1:40 quejas en el sur y 300 en el norte}. {2:En la encuesta, reclamó el 2 % de los afectados del sur y el 30 % de los del norte}. {3:Las quejas no se usan para comparar el servicio entre distritos}."
1 arriba | el dato, tal como llega
2 abajo | por qué no es comparable
3 abajo | la advertencia
:::

## Dónde leerlo
- <a href="https://arxiv.org/pdf/1710.02452" target="_blank" rel="noreferrer">Kontokosta y otros, quejas por calefacción en Nueva York</a>, abierto, en inglés. Dónde se reclama menos de lo esperado. Los autores aclaran que no tienen la verdad de cada edificio.
- <a href="https://leyes.congreso.gob.pe/Documentos/2021_2026/ADLP/Texto_Consolidado/31435-TXM.pdf" target="_blank" rel="noreferrer">Ley 31435</a>, abierta. El plazo de 15 días hábiles.
