import FadeIn from '../components/FadeIn';
import { useCart } from '../components/Cart';
import { orders, products, userData } from '../data/data';
import userPict from '../img/userPict.jpg';
import Navbar from '../components/Navbar';
import '../styles/dashboard.css';

const Dashboard = ({ user }) =>  {
    const { cart } = useCart();

    const getProductDetails = (id) => products.find((p) => p.id === id);

    return (
        <>
            <Navbar/>

            <div className="container">
                <FadeIn>
                    <h1>Welcome, {userData.name}! 👋</h1>
                </FadeIn>
                
                <div className="summary">
                    <FadeIn>
                        <div className="profile">
                            <img src={userPict} alt="User Pict" />
                            <div className='profile-info'>
                                <h2>{userData.name}</h2>
                                <p>Email: {userData.email}</p>
                                <p>Member since: {userData.joinDate}</p>
                            </div>  
                        </div>
                        
                    </FadeIn>

                    <div>
                        <FadeIn>
                            <div className="stats">
                                <h3>Your Summary</h3>
                                <p>Total orders: {userData.totalOrders}</p>
                                <p>Total spent: {userData.totalSpent}</p>
                            </div>
                        </FadeIn>
                    </div>
                </div>

                <FadeIn delay={0.3}>
                    <div className="cart-container">
                        <h2>Your Cart</h2>
                        {cart.length === 0 ? (<h3>No items in cart.</h3>) : 
                        (
                            <table>
                                <thead>
                                    <tr>
                                        <th>Product Image</th>
                                        <th>Product Name</th>
                                        <th>Quantity</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {cart.map((item) => {
                                        const product = getProductDetails(item.id);
                                        return (
                                            <tr key={item.id}>
                                            <td><img src={product.image} alt="Product Image" /></td>
                                            <td>{product.name}</td>
                                            <td>{item.quantity}</td>
                                        </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        )}
                    </div>
                </FadeIn>
                
                
                <div className="orders-container">
                    <FadeIn delay={0.6}>
                        <div className="history-orders">
                            <h2>Your Orders</h2>
                            <table>
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Product Image</th>
                                        <th>Product Name</th>
                                        <th>Status</th>
                                        <th>Total</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {orders.map((order) => (
                                        <tr key={order.id}>
                                            <td>#{order.id}</td>
                                            <td><img src={order.img} alt="Image Product" /></td>
                                            <td>{order.product}</td>
                                            <td className={`status ${order.status.toLocaleLowerCase()}`}>{order.status}</td>
                                             <td>{order.total}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </FadeIn>
                </div>
            </div>
        </>
    );
}

export default Dashboard;