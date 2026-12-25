---
en: lottery incentive, prize-linked savings
simbolos: ["K", "N", "e"]
alias: [incentivo por sorteo, lotería de vacunas, ahorro con premios, rifa para participar, premio grande o muchos chicos, cuenta con sorteos]
preguntas: ["¿Sirve rifar un premio para que la gente participe?", "¿Un premio grande o muchos chicos?"]
respuesta: "Depende. En Sudáfrica una cuenta con premios aumentó el ahorro. Con las vacunas en Estados Unidos los estudios no coinciden, y el efecto, si hubo, fue pequeño."
formula: |
  $$\text{costo por persona}=\frac{\n{1}{K}}{\n{2}{N}\cdot\n{3}{e}}$$
  1 arriba | premio más difusión
  2 abajo | personas a las que llega
  3 abajo | parte que cambia por el sorteo
  lee | el costo por persona que cambió es lo que costó el sorteo, entre las personas a las que llegó por la parte que cambió gracias a él.
figura: premio-sorteo
confunde:
  - [adicionalidad, "**\"Se vacunaron 50 mil tras anunciar el premio: funcionó.\"** Es falso sin comparar. En los estados vecinos, sin premio, también se vacunó mucha gente esas semanas."]
---
## La idea
Rifar un carro entre los contribuyentes puntuales. Sortear un millón entre los vacunados. Es atractivo: **un solo premio y muchísima gente que se ilusiona.** La gente suele dar a una posibilidad muy pequeña más peso del que tiene.

**Donde salió bien.** Un banco de Sudáfrica ofreció una cuenta que, en vez de pagar interés, sorteaba premios cada mes. Quienes la abrieron ahorraron 1 % más de su ingreso, cerca de 40 % más que antes. Gustó sobre todo a quienes no tenían ahorros.

**Donde no está claro.** En 2021 Ohio sorteó un millón de dólares entre vacunados. Un estudio comparó con estados sin sorteo y **no halló aumento.** Otro miró 12 estados y encontró un efecto muy pequeño en 10, a unos 55 dólares por vacunado adicional.

**Una diferencia posible:** ahorrar es algo que mucha gente ya quería hacer. Vacunarse, para quien no quería, era otra cosa.

## Un ejemplo resuelto
Un municipio inventado gasta 200 mil soles en un premio y su difusión, para que 100 000 vecinos paguen a tiempo. Pagan 2 puntos más que en el grupo sin sorteo.
:::anota
$$\frac{\n{1}{200\,000}}{\n{2}{100\,000}\cdot\n{3}{0.02}}=100$$
1 arriba | premio y avisos
2 abajo | vecinos que se enteraron
3 abajo | medido contra un grupo sin sorteo
:::
**100 soles por cada vecino que cambió.** Si el pago promedio es de 250, conviene. Si una [[funciona-impuestos|carta bien escrita]] logra 1.5 puntos por 20 mil soles, la carta sale a 13 por vecino.

## Problemas
### Costo de una rifa
Una rifa cuesta 60 mil soles, llega a 50 000 personas y sube la participación 3 puntos. ¿Cuántos soles cuesta cada participante adicional?
:::respuesta 40
Correcto.
:::
:::si 1.2
Es el costo por persona que se enteró.
:::
:::pista
¿Cuántas personas cambiaron?
:::
:::solución
$60\,000/(50\,000\cdot0.03)=40$.
:::
### Valor promedio de un premio
Se sortea un premio de 100 mil soles entre 40 000 inscritos. ¿Cuántos soles vale, en promedio, para cada uno?
:::respuesta 2.5
Correcto.
:::
:::si 0.4
Dividiste al revés.
:::
:::pista
Reparte el premio entre todos.
:::
:::solución
$100\,000/40\,000=2.5$.
:::
### Un premio o cien
Hay 100 mil soles para premios. ¿Uno grande o cien de mil?
:::opciones
- Probar los dos con grupos sorteados :: Correcto. El grande llama más y los chicos hacen que alguien conozca a un ganador.
- Siempre uno grande :: Atrae al inicio. No se sabe si dura.
- Siempre muchos chicos :: Pueden pasar inadvertidos.
:::
:::pista
¿Qué hace que alguien participe el segundo mes?
:::
:::solución
La primera. El costo es el mismo, así que gana el que mueva a más gente.
:::

## Cuándo no vale
- **Si anima a apostar.** Hay que mirar si la gente con problemas de juego participa más.
- **Reglas del país.** Una rifa pública suele necesitar autorización.
- **Una sola vez.** Un premio sorprende el primer año. El segundo ya se espera.

## Para el informe
:::anota
"El sorteo subió el pago puntual {1:2 puntos frente a los distritos sin sorteo}. {2:Cada vecino adicional costó 100 soles; con la carta, 13}."
1 arriba | contra quién se compara
2 abajo | la alternativa
:::

## Dónde leerlo
- Cole, Iverson y Tufano, contado por <a href="https://insight.kellogg.northwestern.edu/article/using-the-lure-of-a-lottery-to-spur-savings" target="_blank" rel="noreferrer">la escuela Kellogg</a>, en inglés.
- Ohio: <a href="https://www.cidrap.umn.edu/million-dollar-ohio-covid-lottery-didnt-drive-vaccine-uptake-study" target="_blank" rel="noreferrer">estudio que no halló aumento</a> y <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8816613" target="_blank" rel="noreferrer">estudio de doce estados</a>, en inglés.
