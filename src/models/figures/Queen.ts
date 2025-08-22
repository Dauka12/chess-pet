import type { Cell } from "../Cell";
import { Colors } from "../Colors";
import { Figure, FigureNames } from "./Figure";
import blackLogo from '@/assets/BLACK_FIGURES/BLACK_CHESS_QUEEN.png'
import whiteLogo from '@/assets/WHITE_FIGURES/WHITE_CHESS_QUEEN.png'

export class Queen extends Figure {
    constructor(color: Colors, cell: Cell) {
        super(color, cell);
        this.logo = color === Colors.BLACK ? blackLogo : whiteLogo;
        this.name = FigureNames.QUEEN;
    }

    canMove(target: Cell): boolean {
        if (!super.canMove(target)) {
            return false;
        }
        return true
    }
}