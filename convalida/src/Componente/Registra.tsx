import React from 'react'


//importiamo il necessario per la convalida

import { FormState, useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as Yup from 'yup'

//creiamo l'oggetto che dovrà mappare tutti idati inseriti nella form
type oggettoForm = {
    nome: string,
    userName: string,
    anni: number
}

const orange: any = {
    backgroundColor: 'orange',
    width: '80%',
    height: '600px'
}



export const Registra = () => {


    //le regole di convaliDA
    const validazione: any = Yup.object().shape(
        {
            nome: Yup.string().required('Nome obbliagtorio').min(3, "Minimo devi inserire 3 caratteri"),
            userName: Yup.string().max(10, "Devi inserire al massimo 10 caratteri"),
            anni: Yup.number().min(18, "Devi essere maggiorenne")
        }
    )


    //destrutturiamo tutti gli oggetti per mappare dati-regole-convalida
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm<oggettoForm>(
        {
            resolver: yupResolver(validazione)
        }
    )


    const sottometti = (data: oggettoForm) => {
        console.log(data);
        console.log("Invio al backend");
    }




    return (
        <div style={orange}>
            <h1>Componente per gestire la convalida dei dati</h1>

            <form onSubmit={handleSubmit(sottometti)}>
                <label htmlFor="">Digita il tuo nome</label>
                <input type="text" {...register('nome')} />
                <label htmlFor="">{errors.nome?.message}</label> <br />

                <label htmlFor="">Digita userName</label>
                <input type="text"  {...register('userName')} />
                <label htmlFor="">{errors.userName?.message}</label> <br />

                <label htmlFor="">Digita i tuoi anni</label>
                <input type="number"  {...register('anni')} />
                <label htmlFor="">{errors.anni?.message}</label> <br />
                <button type='submit'>Registra</button>
            </form>

        </div>
    )
}