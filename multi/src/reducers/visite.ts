export default function ContatoreVisite(
    Contatore: number = 1500,
    azioneRicevuta: any
) {
    console.log(Contatore);

    switch (azioneRicevuta.type) {
        case "INCREMENTA":
            return(Contatore+1)

        default:
            return Contatore;
    }

}