import type { FC } from "react";
import type { Cell } from "../models/Cell";

interface CellComponentProps {
    cell: Cell,
    isSelected: boolean,
    click: (cell: Cell) => void;
}
export const CellComponent: FC<CellComponentProps> = ({ cell, isSelected, click }) => {
    return (
        <>
            <div 
                className={`cell ${cell.color} ${isSelected ? 'selected' : ''}`}
                onClick={() => click(cell)}
                style={{background: cell.available &&  cell.figure ? 'green' : ''}}
            >
                {cell.available &&  !cell.figure && <div className={"available"}></div>}
                {cell.figure?.logo && <img src={cell.figure?.logo} alt={cell.figure?.name} />}
            </div>
        </>
    );
};
