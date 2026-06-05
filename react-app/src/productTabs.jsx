import Product from "./product"

function ProductTabs(){
    let styles={
        display:"flex",
        flexWrap:"wrap",
        justifyContent:"center",
        alignItem:"center",
        
    }
    return(
        <div style={styles}>
            <Product title="HP Mouse" idx={0}/>
            <Product title="Apple pencil" idx={1}/>
            <Product title="HP keyboard" idx={2}/>
            <Product title="Dell Mouse" idx={3}/>
        </div>
    )
}
export default ProductTabs;