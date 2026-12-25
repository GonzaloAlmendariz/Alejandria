---
en: recurrent events, mean cumulative function
simbolos: []
alias: [eventos recurrentes, recurrent events, función media acumulada, mean cumulative function, MCF, episodios repetidos, reincidencia, reclamos por hogar]
preguntas: ["¿Cuántos episodios tiene cada niño por año, si no a todos los seguí igual?", "¿Miro el primer caso o todos?"]
respuesta: "Cada vez que ocurre un hecho se divide entre quienes estaban en observación, y se suma. Da cuántos hechos junta una persona hasta cada momento."
formula: |
  $$\n{1}{5}\cdot\frac15+\n{2}{2}\cdot\frac{1}{\n{3}{4}}=1.5$$
  1 arriba | cinco episodios con cinco niños en observación
  2 arriba | dos episodios más
  3 abajo | cuando ya quedaban cuatro
  lee | cinco por un quinto, más dos por un cuarto, son uno punto cinco episodios por niño.
figura: hecho-repetido
confunde:
  - [supervivencia, "Kaplan-Meier mira algo que ocurre una vez y multiplica. Aquí puede volver a ocurrir, y se suma."]
  - [regresion-conteos, "La regresión de Poisson compara cuántos hechos hay por unidad de tiempo. Esta curva muestra además cuándo ocurren."]
---
## La idea
La diarrea de un niño, las fallas de una bomba de agua, las quejas de un hogar: son hechos que vuelven. Mirar solo el primero deja fuera casi todo lo que pesa en el servicio.

La curva **promedio acumulada** sube cada vez que ocurre un hecho:
:::anota
$$\text{sube}=\frac{\n{1}{\text{hechos de ese día}}}{\n{2}{\text{en observación ese día}}}$$
1 arriba | de cualquier persona
2 abajo | también quienes ya tuvieron otros
:::

**Quien ya tuvo un hecho sigue contando,** porque puede tener otro. Solo sale cuando se deja de observarlo.

La altura se lee directo: "1.5 episodios por niño en el primer año". Puede pasar de 1, a diferencia de una proporción.

## Un ejemplo resuelto
Se sigue a cinco niños y se anotan los meses con diarrea. Son datos inventados.

| | Episodios, en meses | Seguido hasta el mes |
|:--|:--|--:|
| Ana | 2, 5, 9 | 12 |
| Beto | ninguno | 12 |
| Caro | 4 | 6 |
| Dani | 5, 8 | 10 |
| Eva | 3 | 12 |

Hasta el mes 5 hay cinco episodios con cinco niños en observación: la curva llega a 1.0. Después se va Caro. Los episodios de los meses 8 y 9 se dividen entre cuatro:
:::anota
$$\n{1}{1.0}+\n{2}{\frac14+\frac14}=1.5$$
1 arriba | hasta el mes 5
2 abajo | los meses 8 y 9
:::

Dividir los 7 episodios entre los 5 niños da 1.4. Sale corto: a Caro y a Dani no se los siguió todo el año.

**El primer episodio cuenta otra historia.** Cuatro de cada cinco niños tuvo al menos uno. Con ese dato, Ana, con tres, vale igual que Eva, con uno.

## Problemas
### Un paso más de la curva
La curva va en 0.60 episodios por persona. En el momento siguiente hay 8 personas en observación y ocurren 2 episodios. ¿A cuánto sube?
:::respuesta 0.85 0.005
Correcto.
:::
:::si 0.25
Eso es lo que sube. Falta sumarlo a 0.60.
:::
:::si 0.7
Multiplicaste como en Kaplan-Meier. Aquí los hechos se suman.
:::
:::pista
$0.60+2/8$.
:::
:::solución
$0.60+0.25=0.85$.
:::
### Episodios por año
Hubo 30 episodios entre 25 niños: 15 fueron seguidos un año y 10, medio año. ¿Cuántos episodios hubo por cada año de un niño?
:::respuesta 1.5 0.01
Correcto.
:::
:::si 1.2
Dividiste entre 25 niños. Diez solo aportaron medio año.
:::
:::pista
Suma los años observados: $15+10\cdot0.5$.
:::
:::solución
$30/20=1.5$ episodios por año. Es una tasa única, que supone el mismo ritmo todo el año. La curva no lo supone.
:::
### Programa que evita recaídas
Con el programa y sin él, 60 % de los niños tuvo al menos un episodio. Los episodios por niño bajaron de 2.4 a 1.3. ¿Qué se informa?
:::opciones
- Que no evita el primer episodio y sí los siguientes :: Correcto. Las dos cifras son ciertas y cuentan cosas distintas.
- Que no hay efecto, porque la proporción no cambió :: La atención y el gasto dependen de cuántos episodios hay.
- Que hay un error, porque las dos deberían moverse juntas :: No hace falta. Pueden bajar solo las repeticiones.
:::
:::pista
¿Qué mide cada una?
:::
:::solución
Para la posta importan los 1.1 episodios menos por niño. Para saber si el agua es segura importa también que el primero siga igual.
:::

## Cuándo no vale
- **Los episodios de una misma persona se parecen.** El error estándar se calcula por persona, no por episodio. Sin eso sale demasiado chico.
- **Si el hecho termina con el seguimiento,** como una muerte, la curva necesita un ajuste.
- **Hay que definir cuándo empieza otro episodio.** Dos días de fiebre separados por uno sano pueden ser uno o dos.

## En R
```r
quien <- c(1, 1, 1, 1, 2, 3, 3, 4, 4, 4, 5, 5)
desde <- c(0, 2, 5, 9, 0, 0, 4, 0, 5, 8, 0, 3)
hasta <- c(2, 5, 9, 12, 12, 4, 6, 5, 8, 10, 3, 12)
hecho <- c(1, 1, 1, 0, 0, 1, 0, 1, 1, 0, 1, 0)
en <- sapply(sort(unique(hasta[hecho == 1])), function(t)
  sum(hecho[hasta == t]) / length(unique(quien[desde < t & hasta >= t])))
cumsum(en)                                 # 0.20 0.40 0.60 1.00 1.25 1.50
# comparar grupos: survival::coxph(Surv(desde, hasta, hecho) ~ grupo, cluster = quien)
```

## Para el informe
"Los niños tuvieron 1.5 episodios de diarrea en promedio durante el primer año. Cuatro de cada cinco tuvo al menos uno."

## Dónde leerlo
La documentación de SAS <a href="https://support.sas.com/documentation/cdl/en/qcug/63964/HTML/default/qcug_reliability_sect048.htm" target="_blank" rel="noreferrer">explica el cálculo con reparaciones de equipos</a>, paso por paso. En inglés.
