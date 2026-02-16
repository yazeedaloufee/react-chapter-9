import { useState } from "react"

export default function NewTask({onAdd}) {
    const[enteredTask, setEnteredStask] = useState('');

    function handleChange (event) {
        setEnteredStask(event.target.value);
    }
    function handleAdd() {
        if(enteredTask.trim() === ''){
            return;
        }
        onAdd(enteredTask)
        setEnteredStask('');

    }
    return(
        <div className="flex items-center gap-4">
            <input type="text" onChange={handleChange} value={enteredTask} className="w-64 px-2 py-1 rounded-sm bg-stone-200" ></input>
            <button onClick={handleAdd} className="text-stone-700 hover:text-stone-950">Add task </button>
        </div>
    )
}