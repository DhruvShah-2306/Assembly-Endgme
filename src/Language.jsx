export default function Language(props){
   

    const styles={
        backgroundColor: props.langProps.backgroundColor,
        color: props.langProps.color,
    }
   
    return(
        <span style={styles}
        className={`chip ${props.strike?'lost':""}`}>
            {props.langProps.name}
        </span>
    )
}