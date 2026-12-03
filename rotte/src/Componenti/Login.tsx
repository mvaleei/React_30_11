import React from "react";

const giallo: any = {
    backgroundColor: 'yellow',
    width: '30%'
}

export const Login = () => {


    return <div style={giallo}>
        <h3>Modulo di login</h3>
        <table>
            <tr>
                <td><label htmlFor="">User name</label></td>
                <td>
                    <input type="text" />
                </td>
            </tr>
            <tr>
                <td><label htmlFor="">Password</label></td>
                <td>
                    <input type="text" />
                </td>
            </tr>
            <tr>
                <td></td>
                <td>
                    <button>LOG IN</button>
                </td>
            </tr>
        </table>
    </div>
}