export default function buildLinkedList(values,cyclePosition){
    const nodes=[];
   
    for(let i=0;i<values.length;i++){
        let next;
        if(i===values.length-1){
            if(cyclePosition===-1){
                next=null;
            }
            else{
                next=cyclePosition;
            }
        }
        else{
            next=i+1;
        }
        nodes.push({
            id: i,
            value: values[i],
            next
        });
    }
    return nodes;
}