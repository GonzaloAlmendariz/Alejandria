---
en: re-identification risk, expected re-identifications
simbolos: ["f_i", "F_i"]
alias: [riesgo de una base, reidentificaciones esperadas, riesgo global, riesgo del hogar, únicos en la muestra, únicos en la población, cuasi identificadores]
preguntas: ["¿Cuántas personas de la base se podrían reconocer?", "¿Qué variable conviene quitar antes de entregar?"]
respuesta: "Se cuenta cuántas combinaciones distintas hay. Con quien sabe que todos participaron, esa cantidad es la de personas que acertaría en promedio."
formula: |
  $$\text{riesgo promedio}=\frac{\n{1}{K}}{\n{2}{n}}$$
  1 arriba | combinaciones distintas
  2 abajo | personas en la base
  lee | el riesgo promedio es la cantidad de combinaciones distintas entre la cantidad de personas.
figura: riesgo-base
apuesta:
  p: "Una base de 1000 personas trae sexo, edad y distrito. Si se agrega la ocupación, ¿qué pasa con el riesgo de reconocer a alguien?"
  o: ["Sube o queda igual", "Baja, porque hay más datos", "No cambia, la ocupación no es un nombre"]
  x: "Cada variable parte los grupos en otros más chicos. Nunca los junta."
confunde:
  - [anonimizar, "Allí se mira el riesgo de una persona y cómo bajarlo. Aquí se suma el de todas para decidir sobre la base completa."]
  - [mahalanobis, "Busca combinaciones raras por su distancia al resto. Aquí basta con que nadie más tenga la misma."]
---
## Notación
Una base inventada tiene 12 personas. Quien la recibe conoce sexo, grupo de edad y distrito de sus vecinos. Esas tres variables forman cinco combinaciones.

- $n$ | **Personas en la base.** | $12$
- $K$ | **Combinaciones distintas.** | $5$
- $f_i$ | **Personas de la base con la misma combinación que la persona $i$,** contándola. | $5,3,2,1,1$
- $F_i$ | **Personas de la población con esa combinación.** | $100,60,40,20,1$
- $r_i$ | **Riesgo de la persona $i$:** probabilidad de que la reconozcan. |

## Definición y supuestos
Quien busca a alguien mira su combinación y elige al azar entre los que coinciden:
:::anota
$$r_i=\frac{1}{\n{1}{f_i}}\qquad\text{o}\qquad r_i=\frac{1}{\n{2}{F_i}}$$
1 abajo | si sabe que está en la base
2 abajo | si no lo sabe
:::

1. Los datos de la base y los que conoce esa persona coinciden, sin errores.
1. No tiene otra pista para elegir entre los que coinciden.
1. $F_i$ casi nunca se conoce. Se estima con la suma de los pesos.

## Teorema
### a. Aciertos esperados
Si sabe que todos están en la base, la suma de los riesgos es $K$.
### b. Una variable más nunca baja el riesgo
Al agregar una variable, $K$ sube o queda igual.
### c. Riesgo de un hogar
Si reconocer a un miembro permite reconocer a los demás, el riesgo del hogar es
:::anota
$$1-\n{1}{(1-r_1)(1-r_2)\cdots}$$
1 abajo | que no reconozcan a ninguno
:::

## Demostración
**El plan.** Se suman los riesgos grupo por grupo. En cada grupo, todos los riesgos juntos suman 1.

### 1. Suma por grupos
En un grupo de $f$ personas, cada una tiene riesgo $1/f$. Juntas suman
:::anota
$$\n{1}{f}\cdot\n{2}{\frac1f}=1$$
1 abajo | personas del grupo
2 arriba | riesgo de cada una
:::
Cada grupo aporta 1, sin importar su tamaño. Hay $K$ grupos, así que la suma es $K$. **Queda probado (a).**
:::cuenta Los cinco grupos
$5\cdot\frac15+3\cdot\frac13+2\cdot\frac12+1+1=5$. El riesgo promedio es $5/12=42\,\%$.
:::
### 2. Una variable más
Dos personas que ya eran distintas siguen siéndolo. Dos que eran iguales pueden pasar a ser distintas. Los grupos se parten o quedan igual, y nunca se juntan. **Queda probado (b).**
:::cuenta Un grupo que se parte
Si al agregar la ocupación el grupo de 5 queda en 3 y 2, hay 6 combinaciones. Los aciertos esperados pasan de 5 a 6.
:::
### 3. El hogar
Se supone que reconocer a uno no depende de reconocer a otro. La probabilidad de no reconocer a ninguno es el producto de las probabilidades de fallar con cada uno. Lo contrario es reconocer al menos a uno. **Queda probado (c).**
:::usa independencia
La probabilidad de que ocurran varios sucesos independientes es el producto de sus probabilidades.
:::
:::cuenta Un hogar de tres
Con riesgos de 0.10, 0.05 y 0.20: $1-0.90\cdot0.95\cdot0.80=0.316$. Es más que el de cualquiera de los tres.
:::

## Un ejemplo resuelto
**¿Y si no se sabe quién contestó?** Cuenta la población.

| Grupo | En la base | En la población | Aporta |
|:--|--:|--:|--:|
| 1 | 5 | 100 | 0.05 |
| 2 | 3 | 60 | 0.05 |
| 3 | 2 | 40 | 0.05 |
| 4 | 1 | 20 | 0.05 |
| **5** | 1 | **1** | **1** |

:::anota
$$\n{1}{0.05+0.05+0.05+0.05}+\n{2}{1}=1.2$$
1 abajo | once personas juntas
2 arriba | una sola persona
:::
**Una persona concentra casi todo el riesgo.** Los grupos 4 y 5 tienen una sola persona en la base, pero solo la del 5 es única en su distrito. Borrarle un dato a ella protege más que quitar una variable a todos.

## Problemas
### Riesgo promedio
Una base de 10 personas forma grupos de 4, 4, 1 y 1. Quien la mira sabe que todas participaron. ¿Cuál es el riesgo promedio?
:::respuesta 40 0.01 %
Correcto.
:::
:::si 62.5
Promediaste el riesgo de los grupos. Hay que promediar el de las personas, y en los grandes hay más.
:::
:::pista
Combinaciones entre personas.
:::
:::solución
$4/10=0.4$.
:::
### Riesgo de una pareja
En un hogar, una persona tiene riesgo de 0.10 y la otra, de 0.20. ¿Cuál es el riesgo del hogar?
:::respuesta 28 0.01 %
Correcto.
:::
:::si 30
Al sumar cuentas dos veces el caso en que reconocen a las dos.
:::
:::pista
Uno menos la probabilidad de no reconocer a ninguna.
:::
:::solución
$1-0.9\cdot0.8=0.28$.
:::
### Aciertos con la población
Tres personas de una base comparten combinación con 30 de la población. Otra la comparte con 2. No se sabe quién participó. ¿Cuántos aciertos se esperan?
:::respuesta 0.6 0.001
Correcto. La mayor parte viene de una sola persona.
:::
:::si 0.125
Dividiste el total de personas entre el total de la población. Cada una tiene su propio riesgo.
:::
:::pista
Suma $1/F$ de cada persona de la base.
:::
:::solución
$3/30+1/2=0.6$.
:::
### Fecha de nacimiento
Una base trae edad en años, sexo y distrito. El cliente pide la fecha de nacimiento completa "para calcular la edad exacta". ¿Qué conviene?
:::opciones
- Entregar la edad ya calculada :: Correcto. Con la fecha, casi cada persona queda sola en su grupo.
- Entregar la fecha, porque no es un nombre :: Con sexo y lugar, la fecha identifica a la mayoría.
- Entregar solo el año y el día :: El año ya da la edad. El día agrega riesgo y no aporta nada al análisis.
:::
:::pista
¿Cuántas personas de tu distrito nacieron el mismo día que tú?
:::
:::solución
En Estados Unidos, con datos de 1990, se calculó que 87 % de la gente era única por su sexo, su fecha de nacimiento y su código postal.
:::
### Grupos que se juntan
Demuestra que juntar dos grupos en uno baja en 1 los aciertos esperados, y que ninguna persona queda con más riesgo.
:::pista
Mira cuántas combinaciones quedan y el tamaño del grupo nuevo.
:::
:::solución
Antes, los dos grupos aportaban 1 cada uno. Después hay un solo grupo, que aporta 1. La suma baja en 1. Si los tamaños eran $f$ y $g$, el riesgo de cada persona pasa de $1/f$ o $1/g$ a $1/(f+g)$, que es menor.
:::

## Cuándo no vale
- **El promedio tranquiliza de más.** Un riesgo medio de 1 % puede esconder a diez personas con riesgo de 100 %. Mira también cuántas pasan de un límite.
- **Alguien puede tener más datos.** Lo que hoy no identifica puede hacerlo si se cruza con otra base.
- **Reconocer no es lo único que daña.** Si todo un grupo contestó lo mismo, se sabe la respuesta sin saber quién es quién: [[respuestas-iguales]].

## En R
```r
grupo <- rep(1:5, c(5, 3, 2, 1, 1)); pob <- c(100, 60, 40, 20, 1)
f <- ave(grupo, grupo, FUN = length)
sum(1 / f); round(mean(1 / f), 2)              # 5 aciertos y 0.42 de promedio
sum(1 / pob[grupo])                            # 1.2 si no se sabe quién participó
1 - prod(1 - c(0.10, 0.05, 0.20))              # 0.316, el hogar
```

## Para el informe
"Se midió el riesgo de que alguien sea reconocido por su sexo, edad y distrito. En la base que se entrega, ninguna persona tiene un riesgo mayor de 5 %. Para lograrlo se agrupó la edad y se borró la ocupación de 14 personas."

## Dónde leerlo
La <a href="https://sdcpractice.readthedocs.io/en/latest/measure_risk.html" target="_blank" rel="noreferrer">guía de Benschop y Welch, del Banco Mundial,</a> explica cada medida con código de R. La cifra de 87 % es del <a href="https://dataprivacylab.org/projects/identifiability" target="_blank" rel="noreferrer">trabajo de Latanya Sweeney</a>. En inglés.

## Explícalo sin mirar
1. Por qué el riesgo promedio es $K/n$.
1. Por qué agregar una variable nunca protege.
1. Qué cambia si no se sabe quién contestó.
:::modelo Por qué el riesgo promedio es $K/n$.
En un grupo de cinco personas iguales, cada una tiene un quinto de probabilidad de ser señalada. Entre las cinco suman uno. Pasa lo mismo en un grupo de cien o de una. Entonces cada grupo aporta un acierto esperado, y el total es la cantidad de grupos. Al dividir entre las personas queda el promedio.
- Cada grupo suma 1.
- El total es la cantidad de combinaciones.
- Se divide entre las personas de la base.
falta | Que supone que se sabe quién participó.
:::
