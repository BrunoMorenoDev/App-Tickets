import { clear } from '@testing-library/user-event/dist/clear';
import { type } from '@testing-library/user-event/dist/type';
import React, { use, useState } from 'react'

export const TicketForm = ({ dispatch }) => {

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [prioridad, setPrioridad] = useState("1");

    //[clave, valor]
    //[1, Low]
    const priorityLabels = {
        1: "Low",
        2: "Medium",
        3: "High"
    };

    const clearForm = () => { //es una funcion que borra los campos
        setTitle("");
        setDescription("");
        setPrioridad("1");
    };

    const handleSubmit = (e) => {
        e.preventDefault(); //con esto lo que hago es que cuando envie el form no se recargue la pag
        const infoTicket = {
            id: new Date().toISOString(),
            title,
            description,
            prioridad
        }

        dispatch({
            type: "ADD_TICKET",
            payload: infoTicket
        })

        clearForm();
    }


    return (

        <form className='ticket-form' onSubmit={handleSubmit}>
            <div>
                <label>Title</label>
                <input type='text' className='form-input' value={title} onChange={e => setTitle(e.target.value)}></input>
            </div>
            <div>
                <label>Description</label>
                <textarea type='text' className='form-input' value={description} onChange={e => setDescription(e.target.value)}></textarea>
            </div>

            <fieldset className='priority-fieldset'>
                <legend>Priority</legend>
                {
                    /*
                    tengo que destructurar con [clave, valor]
                    */
                    Object.entries(priorityLabels).map(([clave, valor]) =>
                    (<label key={valor} className='priority-label'>

                        <input type='radio' value={clave} checked={prioridad === clave}
                            onChange={e => setPrioridad(e.target.value)}
                        >

                        </input>
                        {valor}
                    </label>

                    ))

                }
            </fieldset>
            <button type='submit' className='button'>Add Ticket</button>
        </form>

    )
}
