import styles from "./Node.module.css"
export default function Node({value,nextValue,nodeRef}){
    return(
        <div className={styles.nodeCard}>
        <div className={styles.node} ref={nodeRef}>{value}</div>
        <div className={styles.nodeMeta}>
        {
            nextValue===null?"NULL":`Node ${nextValue}`
        }
        </div>
        </div>
    )
}
