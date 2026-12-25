---
en: tourism carrying capacity
simbolos: []
alias: [capacidad de carga turística, aforo de un sendero, límite de visitantes, área natural protegida, cifuentes, sobreturismo, carrying capacity]
preguntas: ["¿Cuánta gente puede visitar un sendero al día?", "¿De dónde sale un aforo?"]
respuesta: "Es cuántas visitas al día admite un lugar. Se calcula cuántas entran por espacio y horario, y se descuenta por el terreno y por lo que se puede atender."
formula: |
  $$C=\frac{\n{1}{L}}{\n{2}{a}}\cdot\n{3}{r}$$
  1 arriba | largo del sendero
  2 abajo | metros que ocupa un grupo, con su distancia
  3 abajo | turnos que entran en un día
  lee | la capacidad física es el largo entre lo que ocupa cada grupo, por los turnos del día.
figura: capacidad-carga
confunde:
  - [uso-parque, "**\"El cálculo da 272 personas, así que con 272 el lugar no se daña.\"** Es falso: la cuenta habla de espacio y de gestión, y el daño se mide en el terreno. En la otra ficha se cuenta cuánta gente usa un lugar. Aquí, cuánta se admite."]
---
## La idea
Un sendero se está desgastando y hay que poner un límite. Un método muy usado en América Latina, propuesto por Miguel Cifuentes, va en tres pasos:

1. **Física.** Cuántos grupos entran, separados entre sí, y cuántos turnos hay en el día.
1. **Real.** Se descuenta por cada problema: tramos que se erosionan, meses de lluvia, horas de sol fuerte, época de anidación. Si el 20 % del sendero se erosiona fácil, se multiplica por 0.80.
1. **Efectiva.** Se multiplica por lo que se puede atender: guardaparques, baños, equipo, frente a lo que haría falta.

**La cuenta se ve exacta y está hecha de decisiones.** ¿Por qué 50 metros entre grupos y no 30? ¿Por qué 17 personas? Quien cambia un supuesto cambia el límite. Por eso los supuestos se publican junto con el número.

**Otro camino es empezar por el daño.** Se define qué cambio se acepta, por ejemplo "el sendero no se ensancha más de medio metro". Se mide cada año, y se ajusta el uso. Cien personas cuidadosas pueden dañar menos que diez que se salen del camino.

## Un ejemplo resuelto
Son datos inventados, con supuestos parecidos a los de las islas Galápagos: grupos de 17 personas, contando al guía, y 50 metros entre grupos. El sendero mide 670 metros. Está abierto 10 horas y recorrerlo toma 2:

:::anota
$$\frac{\n{1}{670}}{\n{2}{17+50}}\cdot\n{3}{5}=50$$
1 arriba | largo del sendero
2 abajo | un grupo y su distancia
3 abajo | 10 horas entre 2
:::
**Real.** El 20 % se erosiona y la lluvia impide entrar el 10 % del tiempo: $50\cdot0.80\cdot0.90=36$ grupos.

**Efectiva.** Hay el 45 % del personal y del equipo que haría falta: $36\cdot0.45=16.2$. Se fijan **16 grupos al día, 272 personas.**

**Con 30 metros entre grupos saldrían 23.** El largo es el mismo. Cambió una decisión.

## Problemas
### Capacidad física de un sendero
Un sendero mide 900 metros. Cada grupo ocupa 60, con su distancia. Está abierto 8 horas y se recorre en 2. ¿Cuántos grupos entran al día?
:::respuesta 60
Correcto.
:::
:::si 15
Esos son los grupos a la vez. Faltan los turnos del día.
:::
:::si 120
Multiplicaste por las 8 horas. Cada grupo se queda 2, así que hay 4 turnos.
:::
:::pista
$\frac{900}{60}\cdot\frac82$.
:::
:::solución
$$15\cdot4=60$$
:::
### Descuentos
La capacidad física es 60 grupos. El 25 % del sendero se inunda y el personal alcanza para el 40 % de lo necesario. ¿Cuántos grupos quedan?
:::respuesta 18
Correcto.
:::
:::si 21
Restaste 25 y 40 por ciento de una vez. Cada descuento se aplica sobre lo que quedó.
:::
:::si 45
Falta el descuento por personal.
:::
:::pista
$60\cdot0.75\cdot0.40$.
:::
:::solución
$$60\cdot0.75\cdot0.40=18$$
:::
### Más guardaparques
Se duplica el personal, y la fórmula duplica el límite de visitantes. El sendero ya está dañado. ¿Qué se decide?
:::opciones
- No subir el límite sin medir antes el terreno :: Correcto. Más personal permite cuidar mejor. El suelo sigue siendo el mismo.
- Subirlo, porque la cuenta lo permite :: La cuenta multiplica gestión por espacio. No sabe cómo está el suelo.
- No contratar personal, para no subir el límite :: El personal sirve. El problema es leer la fórmula como un permiso.
:::
:::pista
¿Qué parte de la fórmula mide el daño?
:::
:::solución
La primera. Se fija primero qué daño se acepta y se revisa cada temporada.
:::

## Cuándo no vale
- **Sumar los sitios.** La capacidad de un parque no es la suma de la de sus senderos: la gente pasa por la misma entrada.
- **Un número para siempre.** Se revisa cuando cambian el clima, el camino o el personal.
- **Olvidar a quienes viven ahí.** El cansancio de los vecinos no entra en esta cuenta, y se pregunta aparte.
- **Descuentos contados dos veces.** Si los tramos que se inundan son los mismos que se erosionan, multiplicar los dos descuenta de más.

## En R
```r
capacidad <- function(L, grupo, dist, horas, dura) L / (grupo + dist) * horas / dura
f <- capacidad(670, 17, 50, 10, 2)
c(f, f * 0.80 * 0.90, f * 0.80 * 0.90 * 0.45)                        # 50.0 36.0 16.2
round(capacidad(670, 17, 30, 10, 2) * 0.80 * 0.90 * 0.45, 1)         # 23.1
```

## Para el informe
:::anota
"Se propone un máximo de {1:16 grupos de 17 personas al día}. {2:Supone 50 metros entre grupos y el personal actual}. {3:Se medirán el ancho del sendero y la basura cada seis meses, y el límite se ajustará con eso}."
1 arriba | la unidad completa
2 abajo | las decisiones que hay detrás
3 abajo | cómo se sabrá si está mal
:::

## Dónde leerlo
- <a href="https://www.ucm.es/data/cont/media/www/pag-51898/CAPACIDAD%20DE%20CARGA_Parque%20Nacional%20de%20GALAPAGOS.pdf" target="_blank" rel="noreferrer">Parque Nacional Galápagos, capacidad de carga</a>, abierto. El método aplicado a unos cincuenta sitios, con sus supuestos y advertencias.
- <a href="https://ucm.es/capacidadcargaturistica/metodologias-para-la-estimacion-de-la-capacidad-de-carga-turistica-en-espacios-naturales" target="_blank" rel="noreferrer">Universidad Complutense, metodologías</a>, abierto. El camino que empieza por el cambio que se acepta.
