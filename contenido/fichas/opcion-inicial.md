---
en: default effect, opt-in versus opt-out
simbolos: ["n", "a"]
alias: [opción por defecto, opción predeterminada, default, inscripción automática, opt-out, casilla marcada]
preguntas: ["¿Qué pasa si la gente queda inscrita sin pedirlo?", "¿Por qué casi nadie cambia la opción que viene marcada?"]
respuesta: "Mucha gente se queda con lo que viene marcado. Inscribir de entrada y dejar salir sube mucho la inscripción, aunque parte de esos inscritos no quería estar."
formula: |
  $$\text{inscritos}=1-\n{1}{n}\cdot\n{2}{a}$$
  1 abajo | parte que no quiere estar
  2 arriba | parte que hace el trámite
  lee | los inscritos son todos menos quienes no quieren estar y además hacen el trámite para salir.
figura: opcion-inicial
confunde:
  - [adicionalidad, "**\"Subió de 18 a 88 % la inscripción: la gente descubrió que lo quería.\"** Es falso. Cambió quién tiene que hacer el trámite. Algunos siguen adentro sin haberlo notado."]
---
## La idea
Un seguro gratuito tiene pocos inscritos. Se puede hacer publicidad. O se puede **cambiar qué pasa con quien no hace nada:** queda dentro, y puede salir cuando quiera.

Se reunieron 58 estudios con 73 675 personas. Cambiar la opción inicial movió las decisiones de forma considerable en promedio. Algunos no hallaron nada y dos salieron al revés.

**Por qué funciona:**

- Hacer el trámite cuesta tiempo, y se deja para después.
- La gente la toma como un consejo de quien diseñó el formulario.
- Lo que ya se tiene cuesta soltarlo.

**La pregunta que casi nadie hace** es cuántos quedaron dentro sin querer. En un seguro gratuito el daño es poco. En un descuento del sueldo puede ser grande. *Cuanto más fácil sea salir, menos importa cuál es la opción inicial, y más se parece la inscripción a lo que la gente quiere.*

## Un ejemplo resuelto
En una empresa inventada, el 60 % quiere el plan de ahorro. Solo el 30 % hace trámites, quiera o no.
:::anota
$$\n{1}{0.60\cdot0.30=0.18}\qquad\n{2}{1-0.40\cdot0.30=0.88}$$
1 abajo | hay que pedir entrar
2 arriba | hay que pedir salir
:::
Con la misma gente y los mismos deseos se pasa de **18 a 88 %.** La verdad es 60. Entre los 88 hay $0.40\cdot0.70=0.28$ que no querían. *Las dos opciones iniciales se equivocan, en sentidos contrarios.*

## Problemas
### Salir de un seguro
Todos quedan inscritos en un seguro. El 20 % no lo quiere, y de ellos la mitad hace el trámite de salir. ¿Qué porcentaje queda inscrito?
:::respuesta 90
Correcto.
:::
:::si 80
Supone que todos los que no quieren salen.
:::
:::si 50
El trámite de salir solo lo hacen quienes no quieren estar.
:::
:::pista
¿Cuántos salen de cada 100?
:::
:::solución
$1-0.2\cdot0.5=0.9$.
:::
### Inscritos sin querer
Todos quedan inscritos. El 40 % no quiere y uno de cada cuatro de ellos sale. ¿Qué porcentaje de todos está dentro sin querer?
:::respuesta 30
Correcto.
:::
:::si 10
Son los que salieron.
:::
:::pista
De los 40, ¿cuántos no hicieron el trámite?
:::
:::solución
$40\cdot0.75=30$.
:::
### Descuento en la planilla
Se propone descontar 5 % del sueldo para un ahorro, con opción de salir. ¿Qué se cuida más?
:::opciones
- Que salir sea tan fácil como leer un aviso :: Correcto. Es el dinero de la gente, y muchos no sabrán que se descuenta.
- Que la inscripción pase de 90 % :: Puede lograrse escondiendo la salida.
- Que el formulario sea largo, para que lo piensen :: Así salen menos, no los que mejor lo pensaron.
:::
:::pista
¿Qué pierde quien no se entera?
:::
:::solución
La primera. Se mide también cuántos saben que están inscritos.
:::

## Cuándo no vale
- **Cuando la gente sabe bien lo que quiere.** Ahí cambia la opción aunque cueste.
- **Si estar inscrito no basta.** Un seguro que nadie usa, o un curso al que nadie va, solo sube la cifra de inscritos.
- **Contra los intereses de la persona.** Marcar de entrada un cargo extra es un abuso conocido y en algunos países está prohibido.

## Para el informe
:::anota
"Con la inscripción automática, {1:la participación pasó de 18 a 88 %}. {2:Un tercio de los inscritos no sabía que lo estaba}."
1 arriba | el efecto
2 abajo | se pregunta en una encuesta corta
:::

## Dónde leerlo
- Jachimowicz y colegas, <a href="https://www.cambridge.org/core/product/A79371F48A293EFEF457CE2735A6E273" target="_blank" rel="noreferrer">When and why defaults influence decisions</a>, 2019, en inglés. Se leyó en resumen.
