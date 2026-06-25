import styles from "./Node.module.css"
export default function Node({value,nextValue}){
    return(
        <div>
        <div className={styles.node}>{value}</div>
        <div>
        {
            nextValue===null?"NULL":`Node ${nextValue}`
        }
        </div>
        </div>
    )
}