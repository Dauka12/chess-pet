import type { FC } from "react";
import type { Board } from "../models/Board";
import { CellComponent } from "./CellComponent";
import { Fragment, useState } from "react";
import type { Cell } from "@/models/Cell";

interface BoardComponentProps {
    board: Board;
    setBoard?: (board: Board) => void;
};

export const BoardComponent: FC<BoardComponentProps> = ({ board, setBoard }) => {
    const [selectedCell, setSelectedCell] = useState<Cell | null>(null)

    function clickCell( cell: Cell ){

        if(selectedCell === cell){
            setSelectedCell(null)
        } else {
            if(cell.figure){
                setSelectedCell(cell)
            }
        }
    }
    
    return (
        <div className="board">
            {board.cells.map((row, index) =>
            (
                <Fragment key={index}>
                    {row.map((cell => (
                        <CellComponent
                            click={clickCell}
                            key={cell.id} 
                            isSelected={cell.x === selectedCell?.x && cell.y === selectedCell.y} 
                            cell={cell} />
                    )))}
                </Fragment>
            )
            )}
        </div>
    );
};
