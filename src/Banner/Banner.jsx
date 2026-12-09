import style from "../Banner/Banner.module.css"
function Banner(){
    let students = ["aswin","sakeeb","shifa","shafna","suhail"]
    return(
        <>
        <h2 className={style.heading}>welcome to banner section</h2>
        <h1>students list</h1>

        <ul>
            {students.map((st)=>(
             <li >{st}</li>
            ))}
        </ul>
        </>
    )
}

export default Banner