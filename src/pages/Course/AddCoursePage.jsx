import {useState} from "react";
import {addCourse} from "../../services/courseService.js";
import {useNavigate} from "react-router-dom";

const AddCoursePage = () => {

    const[name,setName]=useState('');
    const[credits,setCredits]=useState(0);
    const[error,setError]=useState('');
    const navigate = useNavigate();

    const createCourse = async(e) => {
        e.preventDefault()
        setError('')

        try{

            const response = await addCourse(name,credits);
            if(response.success){
                setName('');
                setCredits(0);
                navigate('/courses');
            }else {
                setError('Hubo un error al crear el curso');
            }

        }catch{
            setError('Error durante la creación del curso');
        }

    }


    return(
        <>
            <h2>CREATE COURSE</h2>
            <form onSubmit={createCourse}>
                {error && <p>{error}</p>}
                <label htmlFor="name">Course name</label>
                <input
                    id="name"
                    value={name}
                    onChange={e=>setName(e.target.value)}
                    required
                />
                <label htmlFor="credits">Course credits</label>
                <input
                    id="credits"
                    value={credits}
                    type="number"
                    onChange={e=>setCredits(Number(e.target.value))}
                    required
                />
                <br/>
                <br/>
                <button type="submit">Crear curso</button>
            </form>
        </>
    )

}

export default AddCoursePage;