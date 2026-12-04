const lista: Array<string> = [   //è necessario se voglio inizializzare lo state con un'array
    "Carne", "Parmigiano", "Pane", "Latte"
]


export default function ListaSpesa(
    listato: Array<string> = lista,
    azioneRicevuta: any
) {

    console.log(listato)

    switch (azioneRicevuta.type) {

        case "NUOVA":
            //listato.push(azioneRicevuta.descrizione)
            //console.log([...listato, azioneRicevuta.descrizione]);
            return [...listato, azioneRicevuta.descrizione]

        case "CANCELLA":
            let nuovoListato: Array<string> = listato.filter(
                (voice: string) => voice != azioneRicevuta.voce
            )
            return nuovoListato

        default:
            return listato
    }


}