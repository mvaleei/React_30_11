export default function saldoReducer(
    saldo: number = 300,   // nome dell'oggetto stato da gestire (da mettere nello store centrale)
    azione: any // azione (cosa fare ed EVENTUALMENTE con cosa)
) {

    console.log(saldo)
    console.log(azione);
    switch (azione.type) {
        case "PRELEVA":
            let nuovoSaldo: number = saldo - parseInt(azione.importoDaPrelevare)
            return nuovoSaldo

            break;
        case "VERSA":
            let newSaldo: number = saldo + azione.importDaVersare
            return newSaldo
        //---
        //---
        //break;
        case "AZZERA":
            //---
            //---
            break;
        case "NUOVO":
            return azione.nuovoSaldo

        default:
            return saldo
    }


}







//action->
/*
{
    type: 'PRELEVA',     //nome dell'azione che rappresenta cosa fare OBBLIGATORIO
    nomechiave:valore1, //non obbligatorio
    nomechiave2:valore2,
    nomechiave3:valore3,
    ...,
    ...,
}
    */