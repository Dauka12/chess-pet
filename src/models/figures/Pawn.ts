import type { Cell } from "../Cell";
import { Colors } from "../Colors";
import { Figure, FigureNames } from "./Figure";
import blackLogo from '@/assets/BLACK_FIGURES/BLACK_CHESS_PAWN.png'
import whiteLogo from '@/assets/WHITE_FIGURES/WHITE_CHESS_PAWN.png'

export class Pawn extends Figure {
    constructor(color: Colors, cell: Cell) {
        super(color, cell);
        this.logo = color === Colors.BLACK ? blackLogo : whiteLogo;
        this.name = FigureNames.PAWN;
    }

    canMove(target: Cell): boolean {
        if (!super.canMove(target)) {
            return false;
        }
        return true
    }
}