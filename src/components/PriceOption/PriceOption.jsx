import Feature from "../Feature/Feature";


const PriceOption = ({option}) => {
    const {name, price, features} = option
    return (
        <div className="bg-blue-500 p-5 rounded-3xl flex flex-col text-center">
            <h2>
                <span className="text-7xl font-extrabold">{price}</span>
                <span className="text-2xl">/mon</span>
            </h2>
            <h4 className="text-3xl">{name}</h4>

            <div className="flex-grow">
                {
                    features.map(feature => <Feature feature={feature}></Feature>)
                }
            </div>
            <button className="rounded-2xl bg-green-500 w-full p-2
             mt-5 hover:bg-green-900">
                Buy Now</button>
        </div>
        
    );
};
export default PriceOption;