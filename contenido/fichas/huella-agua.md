---
en: water footprint, water stress
simbolos: ["A", "D"]
alias: [huella hídrica, huella de agua, agua virtual, agua azul, agua verde, agua gris, estrés hídrico, acuífero, pozo que baja, water footprint]
preguntas: ["¿Qué es la huella hídrica?", "¿Cuánta agua gasta producir algo?", "¿El cultivo está secando el pozo?"]
respuesta: "Cuenta el agua que hace falta para producir algo. Los litros solos no dicen el daño: hay que compararlos con el agua que se repone en ese lugar."
formula: |
  $$\text{presión}=\frac{\n{1}{A}}{\n{2}{D}}$$
  1 arriba | agua que se saca en un año
  2 abajo | agua que se repone en ese año
  lee | la presión sobre el agua es lo que se saca entre lo que se repone.
figura: huella-agua
confunde:
  - [huella-carbono, "**\"Gastar mil litros daña igual en cualquier sitio.\"** Es falso. Una tonelada de carbono da lo mismo dónde se emita. Mil litros en un valle seco pesan mucho más que donde llueve."]
---
## La idea
La huella de agua separa tres colores:

- **Verde.** Lluvia que queda en la tierra y usa la planta.
- **Azul.** Agua sacada de ríos y pozos.
- **Gris.** La que haría falta para diluir lo que se ensució.

Sumar los tres da un número grande y poco útil. **Un cultivo de lluvia puede tener más litros y hacer menos daño** que uno regado en el desierto.

Lo que decide es el lugar. Si de un pozo se saca más de lo que se repone, el nivel baja aunque cada empresa sea muy eficiente. Se ha contado del valle de Ica: un agricultor que encontraba agua a 55 metros tuvo que perforar hasta 108, y sacaba poco más de la tercera parte.

## Un ejemplo resuelto
Un valle inventado. Las cifras están en millones de metros cúbicos al año.
:::anota
$$\frac{\n{1}{300}}{\n{2}{200}}=\n{3}{1.5}$$
1 arriba | se saca para riego y ciudades
2 abajo | se repone con el río y la lluvia
3 arriba | por encima de 1, el pozo baja
:::
Una empresa propone regar por goteo y usar 20 % menos por hectárea. **Si con eso siembra 25 % más, no se ahorra nada:** $0.8\cdot1.25=1$. El acuerdo se hace sobre el agua total, no sobre la de cada hectárea.

## Problemas
### Presión sobre un pozo
De un acuífero se sacan 90 millones de metros cúbicos al año y se reponen 60. ¿Cuánto vale la presión?
:::respuesta 1.5
Correcto.
:::
:::si 0.67
Está al revés: va lo que se saca entre lo que se repone.
:::
:::pista
Lo que sale entre lo que entra.
:::
:::solución
$90/60=1.5$. Cada año faltan 30 millones.
:::
### Riego más eficiente
Una hacienda riega 100 hectáreas con 10 mil metros cúbicos cada una. Baja a 7 mil por hectárea y siembra 150. ¿Cuántos miles de metros cúbicos usa ahora?
:::respuesta 1050
Correcto.
:::
:::si 700
Faltan las 50 hectáreas nuevas.
:::
:::si 1000
Es lo que usaba antes.
:::
:::pista
Hectáreas nuevas por agua nueva.
:::
:::solución
$150\cdot7=1050$. Es más eficiente y gasta más agua que antes, 1000.
:::
### Dos proveedores
El producto A usa 2000 litros por kilo, casi todos de lluvia. El B usa 800, todos de un pozo que baja cada año. ¿Cuál preocupa más?
:::opciones
- El B :: Correcto. Saca agua de donde ya falta.
- El A, porque usa más :: Esa lluvia cae igual en ese campo.
- Los dos igual por litro :: Un litro escaso y uno abundante no valen lo mismo.
:::
:::pista
¿De dónde sale cada litro?
:::
:::solución
La primera. Se informa el agua azul, y al lado, la presión del lugar.
:::

## Cuándo no vale
- **Con el promedio del año.** Un río puede alcanzar en marzo y secarse en setiembre. Se mira por meses.
- **Sin medir la reposición.** Es el dato más incierto. Si no se tiene, se mira si el nivel de los pozos baja.
- **Con el agua gris como si fuera consumo.** Es un cálculo de contaminación, no agua que alguien sacó.

## Para el informe
:::anota
"El valle saca {1:1.5 veces el agua que se repone}. {2:El ahorro por hectárea no baja esa cifra si crece el área sembrada}."
1 arriba | el total del lugar
2 abajo | la condición del acuerdo
:::

## Dónde leerlo
- Pfister y otros, <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6192425" target="_blank" rel="noreferrer">por qué se pondera el agua según su escasez</a>, en inglés. Responde a Hoekstra, que prefiere contar los litros.
- Dialogue Earth, <a href="https://dialogue.earth/en/food/3891-peru-s-water-uk-s-asparagus/" target="_blank" rel="noreferrer">los pozos de Ica y el espárrago</a>, en inglés. Reportaje de 2010: las cifras son de entonces.
