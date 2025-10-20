import { FaCheckCircle } from "react-icons/fa";

const Feature = ({feature}) => {
    return (
        <div>
            <p className="flex items-center">
                <FaCheckCircle className="mr-2 text-green-500"></FaCheckCircle>{feature}</p>
        </div>
    );
};

export default Feature;