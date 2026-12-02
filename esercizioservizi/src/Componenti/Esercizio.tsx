import React, { useState } from "react";

import type { IUtente } from "../Interfacce/IUtente";
import type { IPost } from "../Interfacce/IPost";

import axios from 'axios'

export const Esercizio = () => {

    const [idUser, seiIdUser] = useState<number>(0);


    axios.get<Array<IUtente>>(
        "https://jsonplaceholder.typicode.com/users"
    )
        .then(
            (risposta) => {
                setUser(risposta.data)
            }
        )

    const [users, setUser] = useState<Array<IUtente>>([])

    const [posts, setpost] = useState<Array<IPost>>([])

    return (
        <div>
            <h2>Esercizio sui servizi</h2>
            <select

                onChange={
                    (idScelto: any) => {
                        axios.get<Array<IPost>>(
                            "https://jsonplaceholder.typicode.com/posts"
                        )
                            .then(
                                (risposta: any) => {
                                    let postRicevuti: Array<IPost> = risposta.data
                                    setpost(
                                        postRicevuti.filter(
                                            (p: IPost) => p.userId == parseInt(idScelto.target.value)
                                        )
                                    )

                                }
                            )

                    }
                }

            >
                <option value="">Selezionare un utente</option>
                {
                    users.map(
                        (u: IUtente) => {
                            return <option value={u.id}>{u.name} - {u.email} - {u.username}</option>
                        }
                    )
                }
            </select>

            <table>
                {
                    posts.map(
                        (p: IPost) => {
                            return <tr key={p.id}>
                                <td>{p.id}</td>
                                <td>{p.userId}</td>
                                <td>{p.title}</td>
                                <td>{p.body}</td>
                            </tr>
                        }
                    )
                }
            </table>
        </div >
    )


}