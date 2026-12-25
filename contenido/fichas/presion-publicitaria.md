---
en: reach and frequency, gross rating points
simbolos: []
alias: [alcance y frecuencia, puntos de rating, GRP, TRP, impactos de una campaña, plan de medios, gross rating points]
preguntas: ["¿Cuánta gente vio la campaña?", "¿Qué significan 300 puntos de rating?"]
respuesta: "El alcance es la parte de la gente que tuvo la campaña al frente al menos una vez. La frecuencia, cuántas veces en promedio. Multiplicados dan los puntos de rating."
formula: |
  $$\n{1}{\text{GRP}}=\n{2}{A}\cdot\n{3}{F}$$
  1 abajo | contactos por cada 100 personas
  2 arriba | alcance, en porcentaje
  3 abajo | veces que la vio cada una
  lee | los puntos de rating son el alcance por la frecuencia promedio.
figura: presion-publicitaria
confunde:
  - [evaluar-campana, "**\"Con 300 puntos de rating llegamos a todos tres veces.\"** Es falso: también sale de llegar al 50 % seis veces. Tampoco dice si funcionó. Eso se mide en la otra ficha."]
---
## La idea
Una campaña se compra por contactos. **Un contacto es una vez que una persona tuvo el aviso al frente.** La misma persona puede sumar diez.

- **Alcance** ($A$): qué parte de la gente lo tuvo al frente al menos una vez. Cada persona cuenta una sola vez.
- **Frecuencia** ($F$): entre esas personas, cuántas veces en promedio.
- **Puntos de rating** (GRP): contactos por cada 100 personas. Pueden pasar de 100.

**Los mismos 300 puntos pueden ser campañas muy distintas:**

| Alcance | Frecuencia | GRP |
|--:|--:|--:|
| 75 % | 4 | 300 |
| 50 % | 6 | 300 |
| 20 % | 15 | 300 |

Un aviso de vacunación necesita la primera. La tercera cansa a unos pocos.

**Los alcances de dos medios no se suman.** Hay gente que está en los dos. Si estar en uno no tiene que ver con estar en el otro:
$$A=1-(1-A_1)(1-A_2)$$
Es la cuenta de quienes no vieron ninguno.

## Un ejemplo resuelto
Son datos inventados. Una campaña contra el dengue en una ciudad de 50 000 personas suma 90 000 contactos. Una encuesta halla que el 60 % la vio al menos una vez.
:::anota
$$\text{GRP}=100\cdot\frac{90\,000}{50\,000}=180\qquad F=\frac{180}{\n{1}{60}}=\n{2}{3}$$
1 abajo | solo quienes la vieron
2 arriba | veces cada una, en promedio
:::
La radio llegó al 40 % y los paneles al 30 %. Sumados serían 70 %. Sin relación entre los dos serían $1-0.6\cdot0.7=58\,\%$. **Salió 60 %, casi lo esperado.**

El 40 % que no la vio no va a cambiar de conducta por la campaña. Repetir los mismos avisos sube $F$ y casi no toca a ese grupo.

## Problemas
### Frecuencia de una campaña
Una campaña suma 240 000 contactos en una ciudad de 80 000 personas. La vio el 60 %. ¿Cuántas veces la vio, en promedio, cada una de ellas?
:::respuesta 5
Correcto. Son 300 puntos entre un alcance de 60.
:::
:::si 3
Dividiste entre toda la ciudad. La frecuencia es de quienes la vieron.
:::
:::si 300
Esos son los puntos de rating. Falta dividir entre el alcance.
:::
:::pista
La vieron 48 000 personas.
:::
:::solución
$$\frac{240\,000}{48\,000}=5$$
:::
### Alcance de dos medios
La televisión llega al 50 % y la radio al 20 %, y estar en una no tiene que ver con estar en la otra. ¿A qué porcentaje llegan las dos juntas?
:::respuesta 60
Correcto. El 10 % está en las dos.
:::
:::si 70
Contaste dos veces a quienes están en las dos.
:::
:::si 10
Esos son los que están en las dos.
:::
:::pista
¿Qué parte no ve ninguna? $0.5\cdot0.8$.
:::
:::solución
$$1-0.5\cdot0.8=60\,\%$$
:::
### Trescientos puntos
La agencia informa: "logramos 300 puntos de rating". ¿Qué se le pide?
:::opciones
- El alcance y la frecuencia por separado :: Correcto. Sin eso no se sabe si fueron muchos o los mismos de siempre.
- Llegar a 600 la próxima vez :: Se puede duplicar mostrándoselo el doble a la misma gente.
- Nada, tres veces por persona es suficiente :: Tres por persona es el promedio de toda la ciudad, con quienes no la vieron.
:::
:::pista
¿De cuántas maneras se llega a 300?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Tener el aviso al frente no es verlo.** El alcance cuenta la oportunidad. Para saber si lo recuerdan se pregunta: [[conocimiento-marca|conocimiento de marca]].
- **Los medios comparten público.** Quien ve un canal suele ver el otro. El alcance junto queda por debajo de la cuenta.
- **El promedio esconde a los extremos.** Con frecuencia 5 puede haber gente con 1 y gente con 30.
- **La plataforma cuenta aparatos.** Un celular y una computadora de la misma persona suman dos.

## En R
```r
grp <- function(contactos, gente) 100 * contactos / gente
c(grp(90000, 50000) / 60, grp(240000, 80000) / 60)      # 3 5
juntos <- function(...) 1 - prod(1 - c(...))
c(juntos(.4, .3), juntos(.5, .2))                       # 0.58 0.60
rbind(c(75, 4), c(50, 6), c(20, 15)) |> apply(1, prod)  # 300 300 300
```

## Para el informe
:::anota
"La campaña {1:llegó al 60 % de la ciudad, tres veces en promedio}. {2:El 40 % no la tuvo al frente nunca}. {3:El alcance sale de una encuesta posterior, y los contactos, de los medios}."
1 arriba | las dos cifras
2 abajo | lo que los puntos no muestran
3 abajo | de dónde sale cada una
:::

## Dónde leerlo
- <a href="https://en.wikipedia.org/wiki/Gross_rating_point" target="_blank" rel="noreferrer">Wikipedia, puntos de rating</a>, en inglés. Las fórmulas y dos ejemplos.
- <a href="https://en.wikipedia.org/wiki/Reach_(advertising)" target="_blank" rel="noreferrer">Wikipedia, alcance</a>, en inglés. Qué cuenta como alcance en televisión, radio e internet.
