function handleFormSubmit(event){
    event.preventDefault();
    console.log("Form Was Submitted!")
}
export default function Form(){
    return(
        <form>
            <input type="text" placeholder="Write somethong!"/>
            <button onClick={handleFormSubmit}>Submit</button>
        </form>
    )
}