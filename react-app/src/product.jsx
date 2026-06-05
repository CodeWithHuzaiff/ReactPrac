import Price from "./price"
function Product({title,idx}){
    let oldPrices=["299","9999","549","349"];
    let newPrices=["209","9599","449","299"];
    let description=[
        ["wireless","2000 DPI"],
        ["smooth","For iPads"],
        ["reliable","with RGB"],
        ["with RGB","8000 DPI"]
    ];
    return(
        <div className="product">
            <h4>{title}</h4>
            <p>{description[idx][0]}</p>
            <p>{description[idx][1]}</p>
            <Price oldPrice={oldPrices[idx]} newPrice={newPrices[idx]}/>
        </div>
    )
}
export default Product;