import type { FC } from "react";
import type { Cell } from "../models/Cell";

interface CellComponentProps {
    cell: Cell
}
export const CellComponent:FC<CellComponentProps> = ({ cell }) => {
    return (
        <>
            <div className={`cell ${cell.color}`}>
                {cell.figure?.logo && <img src={cell.figure?.logo} alt={cell.figure?.name} />}
            </div>
        </>
    );
};
