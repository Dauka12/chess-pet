import type { FC } from "react";
import type { Board } from "../models/Board";
import { CellComponent } from "./CellComponent";
import {Fragment} from "react";

interface BoardComponentProps {
    board: Board;
    setBoard?: (board: Board) => void;
};

export const BoardComponent: FC<BoardComponentProps> = ({ board, setBoard }) => {
    return (
        <div className="board">
            {board.cells.map((row, index) =>
                (
                    <Fragment key={index}>
                        {row.map((cell => (
                            <CellComponent cell={cell} key={cell.id}/>
                        )))}
                    </Fragment>
                )
            )}
        </div>
    );
};
