function Square({ value, onClick }) {
    return (
        <div onClick={onClick} className={`square ${value}`}>
            <h5>{value}</h5>
        </div>
    );
}
export default Square;