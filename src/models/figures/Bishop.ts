import type { Cell } from "../Cell";
import { Colors } from "../Colors";
import { Figure, FigureNames } from "./Figure";
import whiteLogo from "@/assets/WHITE_FIGURES/WHITE_CHESS_BISHOP.png"
import blackLogo from "@/assets/BLACK_FIGURES/BLACK_CHESS_BISHOP.png"

export class Bishop extends Figure {
    constructor(color: Colors, cell: Cell){
        super(color, cell);
        this.logo = color === Colors.BLACK ? blackLogo : whiteLogo;
        this.name = FigureNames.BISHOP;
    }

    canMove(target: Cell): boolean {
        if(!super.canMove(target)){
            return false;
        }
        return true 
    }
}