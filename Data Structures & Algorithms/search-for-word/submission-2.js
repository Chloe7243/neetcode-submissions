class Solution {
    /**
     * @param {character[][]} board
     * @param {string} word
     * @return {boolean}
     */
    exist(board, word) {
        let found = false;

        const findWord = (i, j, wordIdx)=>{
            if (wordIdx >= word.length)
                return true
            if (i < 0 || i >= board.length || j < 0 || j >= board[i].length){
                return false
            }
            if (board[i][j] !== word[wordIdx]) return false;

            const letter = board[i][j]
            wordIdx += 1
            board[i][j] = "#"
            const found =  findWord(i, j-1, wordIdx) || findWord(i, j+1, wordIdx) || findWord(i-1, j, wordIdx) || findWord(i+1, j, wordIdx)
            board[i][j] = letter;
            return found
            
        }

        for (let i = 0; i < board.length; i++){
            for (let j = 0; j < board[i].length; j++){
                const wordFound = findWord(i, j, 0)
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
