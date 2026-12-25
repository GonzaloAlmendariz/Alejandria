---
en: what works, minimum wage
simbolos: ["a", "b"]
alias: [salario mínimo, remuneración mínima vital, RMV, sueldo mínimo, minimum wage, bunching]
preguntas: ["¿Subir el salario mínimo quita empleo?", "¿Cómo se ve qué pasó con los puestos mal pagados?"]
respuesta: "En Estados Unidos, los empleos que desaparecieron debajo del nuevo mínimo reaparecieron justo encima. En el Perú importa además cuántos patrones lo cumplen."
formula: |
  $$\text{cambio del empleo}=\n{1}{a}-\n{2}{b}$$
  1 arriba | puestos que aparecen encima
  2 abajo | puestos que desaparecen debajo
  lee | el cambio del empleo son los puestos que aparecen encima del nuevo mínimo, menos los que desaparecen debajo.
figura: politica-salario
confunde:
  - [exposicion-choque, "**\"Desaparecieron los puestos de menos del mínimo, así que se perdió empleo.\"** Es falso. Muchos siguen ahí, con un sueldo mayor. Hay que contar los dos lados."]
  - [empleo-informal, "Quien no tiene contrato puede quedar fuera de la regla. Esa ficha explica a quién se cuenta como informal."]
---
## La idea
Cuando sube el salario mínimo, los puestos que pagaban menos tienen tres caminos: suben de sueldo, se pierden o siguen igual sin cumplir. **Contar los puestos por tramo de sueldo muestra cuál tomaron.**

Un estudio lo hizo con 138 aumentos en estados de Estados Unidos, entre 1979 y 2016. Miró cinco años después de cada uno:

- Debajo del nuevo mínimo **desaparecieron** puestos equivalentes a 1.8 % del empleo.
- Justo encima **aparecieron** 2.1 %.
- El sueldo de los trabajadores afectados subió 6.8 %.
- El empleo de ese grupo no cambió con claridad.

Eran mínimos de entre 37 y 59 % del sueldo del medio de cada estado. Más arriba no se sabe.

**En el Perú la cuenta tiene otro lado: el incumplimiento.** Con datos de 2002, el 43 % de quienes trabajaban más de 40 horas ganaba menos que el mínimo. En empresas de menos de 10 personas era el 57 %. Ese estudio, del Banco Central, estimó que un aumento de 10 % bajaría el empleo formal cerca de 1.3 %, con mucha duda.

En la cuenta, $a$ son los puestos que aparecen y $b$ los que desaparecen.

## Un ejemplo resuelto
Con las cifras de Estados Unidos, en por ciento del empleo:
:::anota
$$\n{1}{2.1}-\n{2}{1.8}=\n{3}{0.3}$$
1 arriba | aparecen encima
2 abajo | desaparecen debajo
3 arriba | casi cero, con su margen
:::
Quien mira solo el 1.8 anuncia una pérdida de empleo. **Faltaba mirar el tramo de al lado.**

Con datos peruanos se dibuja lo mismo con la ENAHO: cuántos ganan cada sueldo, antes y después, separando a quienes tienen contrato.

## Problemas
### Cambio neto
En una región, después del aumento hay 12 000 puestos menos debajo del mínimo y 10 500 más justo encima. ¿Cuántos puestos se perdieron en total?
:::respuesta 1500
Correcto.
:::
:::si 12000
Miraste solo debajo del mínimo.
:::
:::si 22500
Sumaste. Los de encima compensan a los de debajo.
:::
:::pista
Resta los que aparecieron.
:::
:::solución
$12\,000-10\,500=1500$.
:::
### Aumento que se recibe
El mínimo sube 100 soles. De los trabajadores que ganaban menos, el 45 % está en empresas que no lo cumplen. En promedio, ¿cuántos soles sube el sueldo de ese grupo?
:::respuesta 55
Correcto.
:::
:::si 45
Es la parte que no recibe nada.
:::
:::si 100
Es lo que sube a quien le cumplen.
:::
:::pista
Solo sube al 55 %.
:::
:::solución
$100\cdot0.55=55$.
:::
### Qué mirar
Un gremio dice que el aumento destruyó empleo, porque ya no hay avisos con el sueldo antiguo. ¿Qué pides?
:::opciones
- Los puestos por tramo de sueldo, antes y después, también justo encima :: Correcto. Ahí se ve si se perdieron o si pagan más.
- Más avisos de la misma página :: Repetiría el mismo problema con más datos.
- La opinión de los trabajadores :: Sirve para otras cosas y no cuenta puestos.
:::
:::pista
¿Adónde pudieron ir esos puestos?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Con un mínimo muy alto frente a los demás sueldos,** el estudio no sirve de guía.
- **No cuenta horas.** Un puesto puede seguir y tener menos horas.
- **Si el mínimo sube en todo el país a la vez,** falta un grupo de comparación, y hay que usar zonas o empresas donde pesa distinto.

## Para el informe
:::anota
"{1:Los puestos bajo el nuevo mínimo cayeron 1.8 %} y {2:los de justo encima subieron 2.1 %}. En el Perú, {3:antes hay que medir cuántas empresas lo cumplen}."
1 arriba | un lado
2 abajo | el otro lado
3 abajo | lo que cambia aquí
:::

## Dónde leerlo
- Cengiz, Dube, Lindner y Zipperer, <a href="https://www.nber.org/papers/w25434.pdf" target="_blank" rel="noreferrer">The Effect of Minimum Wages on Low-Wage Jobs</a>, en inglés. Se leyó salvo el tramo final.
- Céspedes, <a href="https://www.bcrp.gob.pe/docs/Publicaciones/Revista-Estudios-Economicos/13/Estudios-Economicos-13-5.pdf" target="_blank" rel="noreferrer">estudio del Banco Central sobre la remuneración mínima</a>, en español, con datos de 1993 a 2003.
