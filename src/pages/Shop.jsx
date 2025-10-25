import { products } from "../data/data";
import bannerpromotion from "../img/bannerpromotion.png"
import Navbar from '../components/Navbar';
import "../styles//shop.css";
import { useCart } from "../components/Cart";
import FadeIn from "../components/FadeIn";

const Shop = () => {
    const { cart, addToCart, increaseQty, decreaseQty } = useCart();

    const getQuantity = (id) => {
        const item = cart.find((p) => p.id === id);
        return item ? item.quantity : 0;
    };

    return (
        <>
        <Navbar/>
        <div className="banner">
            <img src={bannerpromotion} alt="Banner Promotion" />
        </div>

        <div className="shop">

            <FadeIn>
                <h2>Trending Products</h2>
            </FadeIn>
    
            <FadeIn delay={0.5}>
                <div className="product-grid">
                    {products.map((item) => {
                        const quantity = getQuantity(item.id);
                        return (
                            <div key={item.id} className="product-card">
                                <img src={item.image} alt="{item name}" />
                                <h3>{item.name}</h3>
                                <p>{item.price}</p>
                                {quantity === 0 ? (
                                    <button onClick={() => addToCart(item)}>Add to cart</button>
                                ) : (
                                    <div className="quantity-controls">
                                        <button onClick={() => decreaseQty(item.id)}>-</button>
                                        <span>{quantity}</span>
                                        <button onClick={() => increaseQty(item.id)}>+</button>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </FadeIn>
        </div>
        </>
    );
}

export default Shop;