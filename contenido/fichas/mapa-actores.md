---
en: stakeholder analysis, stakeholder mapping
simbolos: []
alias: [mapa de actores, análisis de actores, interesados, partes interesadas, matriz de poder e interés, viabilidad política, stakeholder analysis, stakeholder map, power interest grid]
preguntas: ["¿Quién puede frenar esta reforma?", "¿Con quién hay que hablar primero?"]
respuesta: "Se anota a quiénes les importa una decisión, qué quieren y cuánto pueden influir. Así se sabe con quién hablar antes de que la decisión se trabe."
formula: |
  $$\text{apoyo}=\sum_i\n{1}{\text{poder}_i}\cdot\n{2}{\text{posición}_i}$$
  1 arriba | de 1, poco, a 3, mucho
  2 abajo | de −2, en contra, a 2, a favor
  lee | el apoyo neto es la suma, actor por actor, de su poder por su posición.
figura: mapa-actores
confunde:
  - [usuarios-estudio, "Esa busca quién va a usar un informe. Esta, quién puede apoyar o frenar una decisión."]
  - [criterios-multiples, "**\"El apoyo suma positivo, así que la reforma saldrá.\"** Es falso. Un solo actor puede tener poder para vetarla. La otra ficha compara opciones con puntajes. Aquí el puntaje solo ordena con quién hablar."]
---
## La idea
Una municipalidad quiere ordenar el comercio en la calle. El estudio técnico es bueno. Tres semanas después del anuncio, la feria está tomada y el alcalde retrocede. **Nadie había preguntado qué perdía cada quien.**

El mapa de actores se hace antes. De cada persona o grupo se anota:

| Se anota | Cómo se averigua |
|:--|:--|
| Qué gana y qué pierde | Se le pregunta, y se mira qué hizo la última vez |
| Su posición, de −2 a 2 | Lo que dice y lo que otros dicen de él |
| Su poder, de 1 a 3 | Qué recursos tiene y si puede moverlos solo |
| Con quién se alía | Con quién firmó o marchó antes |

**Lo que alguien dice en público puede ser distinto de lo que piensa.** Si se declara en contra, suele ser cierto. Si se declara a favor o neutral, se contrasta con lo que cuentan los demás.

**Para qué sirve el mapa.** Para repartir el tiempo:

- **Mucho poder y en contra:** se habla primero. Se busca qué cambio lo dejaría conforme.
- **Mucho poder e indeciso:** es donde una conversación cambia más.
- **Poco poder y a favor:** se le ayuda a organizarse y a hacerse oír.
- **Poco poder y muy afectado:** casi nunca está en la mesa. Se le busca, porque puede perder más que nadie.

## Un ejemplo resuelto
El comercio en la calle, con datos inventados:

| Actor | Poder | Posición | Producto |
|:--|--:|--:|--:|
| Alcalde | 3 | 2 | 6 |
| Asociación de ambulantes | 3 | −2 | −6 |
| Bodegueros | 2 | 1 | 2 |
| Vecinos | 1 | 1 | 1 |
| Policía | 2 | 0 | 0 |
| Suma | | | **3** |

:::anota
$$\n{1}{3}\cdot\n{2}{(-2)}=-6$$
1 arriba | puede tomar la feria
2 abajo | pierde su lugar de venta
:::
La suma es positiva y la ordenanza se frenaría igual: la asociación puede impedirla sola. Al hablar con ella aparece que lo que teme es perder la clientela, no mudarse. Con un local a dos cuadras y un año sin cobro, su posición pasa a 0 y el total, a 9.

**El actor que falta.** Los ambulantes que no son de la asociación no aparecen en la lista. Son los más pobres, y a ellos nadie les ofreció local.

## Problemas
### Apoyo neto
Una reforma tiene tres actores: el ministerio, con poder 3 y posición 1; el sindicato, con poder 2 y posición −2; los padres, con poder 1 y posición 2. ¿Cuánto vale el apoyo neto?
:::respuesta 1
Correcto: apenas a favor.
:::
:::si 9
Sumaste sin el signo del sindicato, que está en contra.
:::
:::si 7
Sumaste el poder con las posiciones. Se multiplica actor por actor.
:::
:::pista
$3\cdot1$, $2\cdot(-2)$ y $1\cdot2$.
:::
:::solución
$3-4+2=1$.
:::
### Con quién se habla primero
Queda una semana. ¿A quién visitas primero?
:::opciones
- Al gremio con mucho poder que todavía no decide :: Correcto. Es donde una visita puede cambiar más el resultado.
- A la organización que ya apoya con entusiasmo :: Ya está convencida. Se le llama después.
- A un opositor sin poder ni aliados :: Conviene oírlo, y no es lo que decide esta semana.
:::
:::pista
¿Dónde puede cambiar algo una conversación?
:::
:::solución
La primera.
:::
### Lo que dice y lo que hace
Un funcionario declara que apoya la reforma. Cuatro de cinco entrevistados dicen que la está demorando. ¿Qué anotas?
:::opciones
- Las dos cosas, y una posición por comprobar :: Correcto. Se busca un hecho: si firmó, si convocó, si contestó.
- A favor, porque es lo que declaró :: Un apoyo declarado cuesta poco.
- En contra, porque lo dicen cuatro :: Pueden repetir el mismo rumor. Hace falta un hecho.
:::
:::pista
¿Qué hecho lo resolvería?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Los puntajes son juicios.** Dos personas los ponen por separado y discuten las diferencias. Sirven para ordenar, no para predecir.
- **El mapa envejece.** Cambia un ministro y cambia la lista. Se pone la fecha.
- **Es un documento delicado.** Dice quién se opone y por qué. Se acuerda con el cliente quién lo ve, y no se entrega una lista para presionar a nadie.

## Para el informe
:::anota
"Identificamos cinco grupos. {1:La asociación de ambulantes puede frenar la ordenanza}, y su preocupación es {2:la clientela, no la mudanza}. {3:Los ambulantes no asociados no están representados en ninguna mesa}."
1 arriba | quién decide de hecho
2 abajo | qué se puede negociar
3 abajo | a quién nadie oyó
:::

## Dónde leerlo
- Schmeer, <a href="https://www.nccmt.ca/uploads/media/media/0001/03/543df006d9a637f899c8757d6ed0ccadf6b334de.pdf" target="_blank" rel="noreferrer">Stakeholder analysis guidelines</a>, en inglés. Trae la tabla, el cuestionario y cómo puntuar el poder.
