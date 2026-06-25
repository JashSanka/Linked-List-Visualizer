export default function getBlockLines(lines,startIndex){
    const block=[];
    const currentIndent=lines[startIndex].search(/\S/);
    for(let i=startIndex+1;i<lines.length;i++){
        const indent=lines[i].search(/\S/);
        if(indent<=currentIndent){
            break;
        }
        block.push(lines[i]);
    }
    return block;
}