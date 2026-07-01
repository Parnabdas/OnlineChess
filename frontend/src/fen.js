export function boardStateToFen(boardState) {

    const files = ["a","b","c","d","e","f","g","h"];
    let fen = "";

    for(let rank = 8; rank >= 1; rank--){

        let empty = 0;

        for(const file of files){

            const piece = boardState[file + rank];

            if(piece == null){

                empty++;

            }else{

                if(empty > 0){

                    fen += empty;
                    empty = 0;

                }

                let p = piece[1];

                if(piece[0] === "w")
                    p = p.toUpperCase();
                else
                    p = p.toLowerCase();

                fen += p;

            }

        }

        if(empty > 0)
            fen += empty;

        if(rank !== 1)
            fen += "/";
    }

    return fen;

}