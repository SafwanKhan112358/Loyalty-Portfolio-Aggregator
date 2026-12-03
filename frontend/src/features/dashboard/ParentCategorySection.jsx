import { useState } from "react";
import { formatMoney } from "../../utils/formatValues";
import ProgramRow from "../../components/ProgramRow";

function ParentCategorySection({name, total, programs}){
    const [open, setOpen] = useState(false);

    return (
        <div>
            <button onClick={() => {setOpen(!open)}}>
                <span>{name}</span>
                <span>{formatMoney(total)}</span>
                <span>{">"}</span>
            </button>

            {open && 
            programs.map((program) =>{
                return <ProgramRow key={program["id"]} program={program}/>
                })
            }
        </div>
    );
}

export default ParentCategorySection;