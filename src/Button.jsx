import "./Button.css"
function Button(){
const handleClick=()=>
{
alert("click on button");
}

return(
    <div className="Button">
        <button onClick={handleClick}>Button Clikcked</button>
    </div>
)
}
export default Button;
