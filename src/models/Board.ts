import { Cell } from "./Cell";
import { Colors } from "./Colors";
import { Bishop } from "./figures/Bishop";
import { King } from "./figures/King";
import { Knight } from "./figures/Knight";
import { Pawn } from "./figures/Pawn";
import { Queen } from "./figures/Queen";
import { Rook } from "./figures/Rook";

export class Board {
    cells: Cell[][] = []

    public initCells() {
        for (let i = 0; i < 8; i++) {
            const row: Cell[] = []
            for (let j = 0; j < 8; j++) {
                if ((i + j) % 2 === 0) {
                    row.push(new Cell(j, i, Colors.BLACK, null, this))
                } else {
                    row.push(new Cell(j, i, Colors.WHITE, null, this))
                }
            }
            this.cells.push(row)
        }
    }

    public getCell(x: number, y: number ){
        return this.cells[y][x]
    }

    public addFigures(){
        const backRank = [Rook, Knight, Bishop, Queen, King, Bishop, Knight, Rook];

        backRank.forEach((Piece, x) => new Piece(Colors.WHITE, this.getCell(x, 0)));

        [...backRank].reverse().forEach((Piece, x) => new Piece(Colors.BLACK, this.getCell(x, 7)));

        for (let x = 0; x < 8; x++) {
            new Pawn(Colors.WHITE, this.getCell(x, 1))
            new Pawn(Colors.BLACK, this.getCell(x, 6))
        }
    }
}