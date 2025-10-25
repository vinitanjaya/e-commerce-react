import { motion } from "framer-motion";

const FadeIn = ({ children, delay = 0, className = "" }) => {
    const fadeUp = {
        hidden: {opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };
    
    return (
        <motion.div
            className={className}
            initial= "hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.8, delay}}
        >
            {children}
        </motion.div>
    );
}

export default FadeIn;