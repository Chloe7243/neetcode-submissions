class Solution {
    /**
     * @param {character[][]} board
     * @param {string} word
     * @return {boolean}
     */
    exist(board, word) {
        let found = false;

        const findWord = (i, j, wordIdx, used)=>{
            if (wordIdx >= word.length)
                return true
            if (i < 0 || i >= board.length || j < 0 || j >= board[i].length || used[`${i}${j}`] ){
                return false
            }

            const letter = board[i][j]
            const wordLetter = word[wordIdx]
            if (letter == wordLetter){
                wordIdx += 1
                used[`${i}${j}`] = wordIdx
                const L = findWord(i, j-1, wordIdx, {...used})
                const R = findWord(i, j+1, wordIdx, {...used})
                const U = findWord(i-1, j, wordIdx, {...used})
                const D = findWord(i+1, j, wordIdx, {...used})

                return L || R || U || D

            }else{
                return false
            }
        }

        for (let i = 0; i < board.length; i++){
            for (let j = 0; j < board[i].length; j++){
                const used = {}
                const wordFound = findWord(i, j, 0, used)
                if (wordFound){
                    found = true
                    break
                }else{
                    continue
                }

            }

        }
        return found
    }
}
