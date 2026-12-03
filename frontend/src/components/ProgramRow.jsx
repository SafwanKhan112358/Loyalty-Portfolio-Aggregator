import { categoryIcons, giftIcon } from "../utils/categoryIcons";
import { formatMoney, formatPoints } from "../utils/formatValues";

function ProgramRow({program}){

    const hasBalance = program["points"] !== null;
    const ProgramIcon = program["category"] !== null ? categoryIcons[program["category"]] : giftIcon;
    
    return (
        <div>
            <ProgramIcon />
            <h1>{program["name"]}</h1>
            {!hasBalance ? <h1>No Balance Yet</h1> : program["type"] === "points" ? <h1>{`${formatPoints(program["points"])} points`}</h1> : <h1>{formatMoney(program["points"])}</h1>}
            <h1>{formatMoney(program["dollar_value"])}</h1>
        </div>
    );
}

export default ProgramRow;