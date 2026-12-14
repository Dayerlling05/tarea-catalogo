const ProductCard = ({name, price, inStock}) => {
    return (
        <div className={inStock ? "product-card": "product-card out-of-stock"}>
            <h2>{name}</h2>
            <p>Precio C$ {price}</p>
            <p  className={inStock ? "available" : "unavailable"}>
                {inStock ? "Disponible": "Agotado"}
            </p>
        </div>
    );
};
export default ProductCard;