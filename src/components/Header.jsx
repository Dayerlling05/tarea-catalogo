const Header = ({businessName, isOpen}) =>{
    return (
        <header className="header">
            <h1>{businessName}</h1>
            <p>Estado: {isOpen ? "Abierto": "Cerrado"}</p>
        </header>
    );
};
export default Header;