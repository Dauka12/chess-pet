import type { FC } from "react";
import type { Board } from "../models/Board";
import { CellComponent } from "./CellComponent";
import { Fragment, useEffect, useState } from "react";
import type { Cell } from "@/models/Cell";

interface BoardComponentProps {
    board: Board;
    setBoard?: (board: Board) => void;
};

export const BoardComponent: FC<BoardComponentProps> = ({ board, setBoard }) => {
    const [selectedCell, setSelectedCell] = useState<Cell | null>(null)

    function clickCell(cell: Cell) {
        if (selectedCell && selectedCell !== cell && selectedCell.figure?.canMove(cell)) {
            selectedCell.moveFigure(cell);
            setSelectedCell(null);
            updateBoard()
        } else {
            setSelectedCell(cell)
        }
    }
    useEffect(() => {
        highlightCells()
    }, [selectedCell])

    function highlightCells() {
        board.highlightCells(selectedCell)
        updateBoard()
    }

    function updateBoard() {
        const newBoard = board.getCopyBoard()
        setBoard && setBoard(newBoard)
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
