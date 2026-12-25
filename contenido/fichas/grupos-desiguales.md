---
en: sample ratio mismatch, SRM
simbolos: ["n_1", "n_0"]
alias: [sample ratio mismatch, SRM, grupos de distinto tamaño, error de asignación, falla en la prueba A/B, reparto desigual]
preguntas: ["¿Es normal que los dos grupos no tengan el mismo tamaño?", "¿Cómo sé si una prueba A/B está mal hecha?"]
respuesta: "Si se sorteó mitad y mitad, los dos grupos deben salir casi iguales. Cuando difieren más de lo que da el azar, algo falló y el resultado no se usa."
formula: |
  $$z=\frac{\n{1}{n_1-n_0}}{\sqrt{\n{2}{n_1+n_0}}}$$
  1 arriba | cuántas personas más tiene un grupo
  2 abajo | personas en total
  lee | zeta es la diferencia entre los dos grupos, dividida entre la raíz del total.
figura: grupos-desiguales
confunde:
  - [balance, "Revisa si los grupos se parecen en edad o ingreso. Aquí se revisa algo anterior: cuántos hay en cada uno."]
  - [perdidos, "**\"Basta con quitar al azar los que sobran.\"** Es falso. No falta gente cualquiera: faltan los que el error dejó fuera, y nadie sabe en qué se diferencian."]
---
## La idea
Una prueba reparte a los visitantes de una página en dos versiones, mitad y mitad. Salen 10 300 en una y 9700 en la otra. Parece poca cosa. **Es señal de que algo se rompió.**

Al lanzar una moneda 20 000 veces casi nunca se aleja tanto. $n_1$ y $n_0$ son las personas de cada grupo. El cociente $z$ dice cuántas desviaciones se alejaron de la mitad.

**Qué límite usar.** Con 2 saltaría una alarma falsa en una de cada veinte pruebas. Como se revisa siempre, Microsoft usa uno más exigente, que equivale a un $z$ de 3.5.

**Por qué importa.** Una versión tardaba más en cargar y los impacientes se fueron antes de ser contados. Quedaron los pacientes, que compran más. La versión lenta parece mejor.

Ocurre en cerca de 6 % de las pruebas de Microsoft.

## Un ejemplo resuelto
Con 10 300 y 9700:
:::anota
$$\frac{\n{1}{10\,300-9700}}{\sqrt{\n{2}{20\,000}}}=4.24$$
1 arriba | 600 personas de más
2 abajo | el total
:::
Pasa de 3.5. El resultado no se lee hasta encontrar la causa.

Con 10 100 y 9900 sale 1.41, y no hay nada que explicar.

**Un caso real.** En una página de noticias, mostrar más imágenes parecía bajar el uso. Los grupos no cuadraban. El sistema había borrado a los lectores más activos por creer que eran programas automáticos. Con ellos de vuelta, la versión con más imágenes era la mejor.

## Problemas
### Alarma de reparto
Una prueba mitad y mitad termina con 5200 y 4800 personas. ¿Cuánto vale $z$?
:::respuesta 4
Correcto. Hay que buscar el error.
:::
:::si 0.04
Dividiste entre el total, sin la raíz.
:::
:::si 2
Dividiste 200, lo que un grupo se aleja de la mitad, entre 100. Se usa la diferencia entre los dos.
:::
:::pista
La raíz de 10 000 es 100.
:::
:::solución
$400/100=4$.
:::
### Diferencia pequeña
Quedan 1275 y 1225 personas. ¿Cuánto vale $z$?
:::respuesta 1
Correcto. Es normal.
:::
:::si 0.02
Falta la raíz del total.
:::
:::si 50
Es la diferencia. Falta dividirla.
:::
:::pista
La raíz de 2500 es 50.
:::
:::solución
$50/50=1$.
:::
### Decisión tras la alarma
La alarma salta y la versión nueva gana por mucho. ¿Qué se hace?
:::opciones
- No usar el resultado y buscar qué falló :: Correcto. La ganancia puede venir de quienes desaparecieron.
- Usarlo, porque la ventaja es grande :: Una falla de conteo puede crear ventajas grandes.
- Igualar los grupos quitando personas al azar :: Los que faltan no faltan al azar.
:::
:::pista
¿Quiénes son los que no aparecen?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Si el reparto no era mitad y mitad,** la fórmula cambia. Se compara con la parte planeada, con la [[ji|prueba ji cuadrado]].
- **Si se sortearon escuelas o barrios,** el número de personas varía mucho y la alarma salta sin motivo. Se cuentan los grupos sorteados.
- **Que cuadre no prueba que todo esté bien.** Pueden faltar personas de los dos lados.

## Para el informe
:::anota
"Se sorteó mitad y mitad, y quedaron 10 100 y 9900 personas. {1:La diferencia es la que da el azar}."
1 abajo | va antes de cualquier resultado
:::

## Dónde leerlo
- Microsoft, <a href="https://www.microsoft.com/en-us/research/articles/diagnosing-sample-ratio-mismatch-in-a-b-testing/" target="_blank" rel="noreferrer">Diagnosing sample ratio mismatch in A/B testing</a>, en inglés. Con qué frecuencia ocurre, las causas y el caso de las imágenes.
