export default function buildLinkedList(values,cyclePosition){
    const nodes=[];
    for(let i=0;i<values.length;i++){
        nodes.push({
            id: i,
            value: values[i],
            next: i===values.length-1?null:i+1
        });
    }
    return nodes;
}