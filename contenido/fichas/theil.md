---
en: Theil index, generalized entropy
simbolos: ["T", "s_i", "s_g", "T_g", "\\mu_g"]
alias: [theil, índice de theil, entropía, entropía generalizada, desigualdad entre grupos, desigualdad dentro de los grupos, descomposición de la desigualdad, mean log deviation, within, between]
preguntas: ["¿La desigualdad está entre regiones o dentro de ellas?", "¿Qué parte de la desigualdad explica el campo y la ciudad?"]
respuesta: "Mide la desigualdad y se parte en dos sumandos exactos: lo que hay entre los grupos y lo que hay dentro de cada uno. El Gini no lo permite."
formula: |
  $$T=\n{1}{\sum_g s_g\ln\frac{\mu_g}{\mu}}+\n{2}{\sum_g s_g\,T_g}$$
  1 abajo | entre los grupos
  2 arriba | dentro de cada grupo
  lee | te es la suma, sobre los grupos, de su parte del ingreso por el logaritmo de su promedio entre el promedio total, más la suma de su parte por su propio índice.
figura: theil-entre
calculadora: theil
apuesta:
  p: "En la ciudad se gana en promedio el doble que en el campo. Si se igualaran los dos promedios, ¿desaparecería casi toda la desigualdad del país?"
  o: ["No se sabe sin mirar dentro de cada zona", "Sí, el doble es muchísimo", "Sí, si las zonas son del mismo tamaño"]
  x: "Dentro de la ciudad y dentro del campo también hay ricos y pobres. En muchos países ahí está la mayor parte."
confunde:
  - [gini, "El Gini es más conocido y va de 0 a 1. El Theil no tiene un tope fijo, y a cambio se parte exactamente en \"entre\" y \"dentro\"."]
  - [entre-dentro, "Ahí se parte una varianza. Aquí se parte la desigualdad, que no depende de la moneda."]
---
## Notación
- $x_i$ | **El ingreso de la persona $i$.** | $2,4,6,8$
- $s_i$ | **Su parte del total.** | $0.1,\,0.2,\,0.3,\,0.4$
- $T$ | **El índice de Theil.** Vale 0 si todos ganan igual. | $0.106$
- $g$ | **Un grupo:** campo o ciudad. |
- $n_g$ | **Cuántas personas** tiene el grupo. | $2$ y $2$
- $s_g$ | **La parte del ingreso total** que tiene el grupo. | $0.3$ y $0.7$
- $\mu_g$ | **El ingreso promedio del grupo.** | $3$ y $7$
- $T_g$ | **El Theil calculado solo con el grupo.** |

### Símbolos de fichas anteriores
- $n$ | **Cuántas personas hay.** | $4$
- $\mu$ | **El ingreso promedio de todos.** | $5$
- $\ln$ | **El logaritmo natural.** Vale 0 en 1, es negativo por debajo y positivo por encima. |

:::anota
$$\n{1}{x_i}/\n{2}{\mu}=8/5=\n{3}{1.6}$$
1 arriba | lo que gana la persona
2 abajo | el promedio
3 arriba | gana 1.6 veces el promedio
:::

## Definición y supuestos
A cada persona se le mira cuántas veces el promedio gana, y el logaritmo de eso:
:::anota
$$T=\frac1n\sum_i\n{1}{\frac{x_i}{\mu}}\,\n{2}{\ln\frac{x_i}{\mu}}$$
1 abajo | cuántas veces el promedio
2 arriba | negativo si gana menos, positivo si gana más
lee | el promedio de cada ingreso relativo por su logaritmo.
:::

Con las partes $s_i=x_i/(n\mu)$ se escribe más corto, y es la forma que se usa abajo: $T=\sum_i s_i\ln(n\,s_i)$.

Se supone que:
1. Nadie tiene ingreso negativo y el total es mayor que cero. Un ingreso de cero aporta cero.
1. **Cada persona está en un solo grupo** y todos los grupos juntos son toda la población.

## Teorema
### a. Entre qué valores está
$0\le T\le\ln n$. Vale 0 solo si todos ganan igual, y $\ln n$ si uno lo tiene todo.
### b. Suma de dos partes
:::anota
$$T=\n{1}{\sum_g s_g\ln\frac{\mu_g}{\mu}}+\n{2}{\sum_g s_g\,T_g}$$
1 abajo | el Theil si en cada grupo todos ganaran igual
2 arriba | lo que queda dentro
:::
### c. Cambio de moneda
Multiplicar todos los ingresos por un mismo número no cambia $T$ ni ninguna de sus dos partes.

## Demostración
**El plan.** (a) usa un hecho del logaritmo: nunca pasa de la recta $z-1$. (b) sale de escribir la parte de una persona como la parte de su grupo por su parte dentro del grupo. El logaritmo convierte ese producto en una suma. (c) se ve en la fórmula.

### 1. El menor valor
Para todo $z>0$, $\ln z\le z-1$, con igualdad solo en $z=1$. Se usa con $z=\dfrac{1}{n s_i}$, sobre quienes tienen algún ingreso:
:::anota
$$-T=\sum_i s_i\ln\frac{1}{n s_i}\le\n{1}{\sum_i s_i\Bigl(\frac{1}{n s_i}-1\Bigr)}=\n{2}{\sum_i\frac1n}-\n{3}{\sum_i s_i}\le0$$
1 abajo | cada logaritmo, cambiado por algo mayor
2 arriba | como mucho 1
3 abajo | todas las partes suman 1
:::
Entonces $T\ge0$. Hay igualdad solo si $n s_i=1$ para todos, es decir, si todos tienen la misma parte.
:::usa log
$\ln\frac1a=-\ln a$. Por eso aparece $-T$.
:::
:::casas
$0.1\ln0.4+0.2\ln0.8+0.3\ln1.2+0.4\ln1.6=0.106$. Es mayor que cero.
:::
### 2. El mayor valor
Ninguna parte pasa de 1, así que $\ln(n s_i)\le\ln n$. Entonces $T\le\sum_i s_i\ln n=\ln n$. Si uno lo tiene todo, su parte es 1 y sale justo $\ln n$. **Queda probado (a).**
:::casas
Con cuatro casas el tope es $\ln4=1.386$. Los cuatro ingresos están lejos de eso: $0.106$.
:::
### 3. Una persona dentro de su grupo
Llama $s_{i|g}$ a la parte que tiene $i$ del ingreso de su grupo. Entonces $s_i=s_g\,s_{i|g}$, y
:::anota
$$n\,s_i=\n{1}{n_g\,s_{i|g}}\cdot\n{2}{\frac{n\,s_g}{n_g}}=(n_g\,s_{i|g})\cdot\frac{\mu_g}{\mu}$$
1 abajo | frente al promedio de su grupo
2 arriba | su grupo frente a todos
:::
La última igualdad vale porque el grupo reúne $n_g\mu_g$ del total $n\mu$.
:::casas
La casa de 8 está en la ciudad, con la de 6. Gana $8/7$ del promedio de su grupo, y su grupo gana $7/5$ del total. $\tfrac87\cdot\tfrac75=1.6$.
:::
### 4. El logaritmo separa
Se toma logaritmo, se multiplica por $s_g s_{i|g}$ y se suma:
:::anota
$$T=\sum_g s_g\,\n{1}{\sum_{i\in g}s_{i|g}\ln(n_g s_{i|g})}+\sum_g s_g\ln\frac{\mu_g}{\mu}\,\n{2}{\sum_{i\in g}s_{i|g}}$$
1 abajo | es $T_g$
2 arriba | es 1
:::
**Queda probado (b).**
:::usa log
El logaritmo de un producto es la suma de los logaritmos.
:::
:::casas
Entre: $0.3\ln\tfrac35+0.7\ln\tfrac75=0.082$. Dentro: $0.3\cdot0.0566+0.7\cdot0.0102=0.024$. Suman $0.106$.
:::
### 5. La moneda
Si todos los ingresos se multiplican por $k$, también los promedios. Los cocientes $x_i/\mu$ y $\mu_g/\mu$ no cambian, y tampoco las partes. **Queda probado (c).**

## Un ejemplo resuelto
**Cuatro casas:** las del campo ganan 2 y 4; las de la ciudad, 6 y 8.

| | Parte del ingreso | Promedio | Theil del grupo |
|:--|--:|--:|--:|
| Campo | 0.3 | 3 | 0.057 |
| Ciudad | 0.7 | 7 | 0.010 |
| Todas | 1 | 5 | 0.106 |

:::anota
$$\n{1}{0.3\ln\tfrac35+0.7\ln\tfrac75}=0.082\qquad\n{2}{0.3(0.057)+0.7(0.010)}=0.024$$
1 abajo | entre campo y ciudad
2 arriba | dentro de cada zona
:::

Entre zonas está $0.082/0.106=77\,\%$ de la desigualdad.

**Con datos reales suele ser al revés.** En Sudáfrica, uno de los países más desiguales, cerca de tres cuartas partes de la desigualdad de 2015 estaba dentro de cada grupo racial. Lo que queda entre los grupos sigue siendo muchísimo.

**Hay otra versión,** la desviación logarítmica media: $L=\frac1n\sum\ln\frac{\mu}{x_i}$. También se parte en dos y usa la parte de la **población** en vez de la del ingreso. Pesa más lo que pasa con los pobres. Con las cuatro casas da $0.122$.

## Problemas
### Theil de dos personas
Dos personas ganan 1 y 3. ¿Cuánto vale el Theil?
:::respuesta 0.131 0.002
Correcto.
:::
:::si 0.262
Esa es la suma. Falta dividir entre las 2 personas.
:::
:::pista
El promedio es 2, así que las veces el promedio son 0.5 y 1.5.
:::
:::solución
:::anota
$$\frac{\n{1}{0.5\ln0.5}+\n{2}{1.5\ln1.5}}{2}=\frac{-0.347+0.608}{2}=0.131$$
1 arriba | quien gana la mitad del promedio
2 arriba | quien gana una vez y media
:::
:::
### Parte que está entre regiones
El Theil de un país es 0.40. La suma de lo que hay dentro de sus regiones es 0.28. ¿Qué porcentaje de la desigualdad está entre regiones?
:::respuesta 30 %
Correcto.
:::
:::si 70
Esa es la parte de dentro.
:::
:::si 12
Esa es la resta, 0.12, leída como porcentaje. Falta dividir entre el total.
:::
:::pista
Entre más dentro suman 0.40.
:::
:::solución
Entre regiones hay $0.40-0.28=0.12$. Es $0.12/0.40=30\,\%$ del total.
:::
### Desigualdad entre dos zonas
Dos zonas tienen la misma cantidad de personas. Una gana en promedio 800 soles y la otra, 1200. ¿Cuánto vale la parte "entre zonas" del Theil?
:::respuesta 0.020 0.0006
Correcto.
:::
:::si -0.02
Usaste la parte de la población, 0.5 y 0.5. El Theil pesa con la parte del ingreso. Nunca sale negativo.
:::
:::pista
El promedio total es 1000. La primera zona tiene $800/2000=0.4$ del ingreso.
:::
:::solución
$0.4\ln0.8+0.6\ln1.2=-0.0893+0.1094=0.0201$.
:::
### Tres regiones o veinticinco
Un informe parte la desigualdad del país en costa, sierra y selva, y le sale 10 % entre grupos. Otro usa 25 regiones y le sale 18 %. Los datos son los mismos. ¿Qué explica la diferencia?
:::opciones
- Con más grupos, lo que estaba dentro pasa a estar entre :: Correcto. Al dividir la costa, las diferencias entre sus regiones ya no quedan escondidas dentro de ella.
- Uno de los dos hizo mal la cuenta :: Las dos pueden estar bien. Cambió la pregunta, no los datos.
- La desigualdad es mayor en el segundo informe :: El total es el mismo. Cambia cómo se parte.
:::
:::pista
¿Qué pasaría si cada persona fuera un grupo?
:::
:::solución
Con una persona por grupo, todo queda entre grupos. Por eso el porcentaje solo se compara entre años o países con los mismos grupos.
:::
### Una población copiada
Demuestra que si se duplica cada persona, de modo que hay dos con cada ingreso, el Theil no cambia.
:::pista
Usa la forma con el promedio: $T=\frac1n\sum\frac{x_i}{\mu}\ln\frac{x_i}{\mu}$.
:::
:::solución
El promedio $\mu$ es el mismo. En la suma, cada término aparece dos veces, así que se duplica. También se duplica $n$. El 2 se cancela y $T$ queda igual. Por eso se pueden comparar países de distinto tamaño.
:::

## Cuándo no vale
- **Que 20 % esté "entre grupos" no dice que el grupo importe poco.** Igualar dos promedios puede cambiarle la vida a millones y mover poco el índice. Tampoco dice que el grupo sea la causa.
- **No se compara el porcentaje entre estudios** que usaron distintos grupos.
- **El número solo no dice nada.** Un Theil de 0.35 no tiene una lectura en palabras. Se presenta el Gini, y el Theil se usa para partirlo.
- **Con ingresos en cero** la versión $L$ no se puede calcular.

## En R
```r
x <- c(2, 4, 6, 8); g <- c("campo", "campo", "ciudad", "ciudad")
theil <- function(x) mean(x / mean(x) * log(x / mean(x)))
theil(x)                                             # 0.106
s <- tapply(x, g, sum) / sum(x); m <- tapply(x, g, mean)
sum(s * log(m / mean(x)))                            # 0.082, entre
sum(s * tapply(x, g, theil))                         # 0.024, dentro
# Con el diseño de la encuesta: convey::svygeidec(~ingreso, ~zona, disenio, epsilon = 1)
```

## Para el informe
"El 77 % de la desigualdad del ingreso, medida con el índice de Theil, está entre campo y ciudad. El resto está dentro de cada zona."

## Dónde leerlo
El <a href="https://www.afd.fr/sites/default/files/2026-01/handbook-on-inequality-measurements-updated-version.pdf" target="_blank" rel="noreferrer">manual de medición de la desigualdad de la AFD</a>, en inglés, compara todos los índices y trae el caso de Sudáfrica. Unas <a href="https://thedocs.worldbank.org/en/doc/20f02031de132cc3d76b91b5ed8737d0-0050012017/related/lecture-13.pdf" target="_blank" rel="noreferrer">láminas del Banco Mundial</a> dan la fórmula de la versión $L$ y la aplican a Botsuana.

## Explícalo sin mirar
1. Qué dos partes suman el índice.
1. Por qué el logaritmo permite separarlas.
1. Qué pasa con la parte "entre" si se usan más grupos.
1. Por qué no conviene presentar un Theil de 0.35 sin más.
:::modelo Qué dos partes suman el índice.
Una parte es la desigualdad que quedaría si dentro de cada grupo todos ganaran el promedio de su grupo. La otra es la desigualdad que hay dentro de cada grupo, y cada grupo pesa según su parte del ingreso. La suma da exactamente el total.
- La parte "entre" reemplaza a cada persona por el promedio de su grupo.
- La parte "dentro" promedia el índice de cada grupo, con su parte del ingreso.
- No sobra nada: suman el total.
falta | Decir que la parte "entre" mide si el grupo causa la desigualdad.
:::
