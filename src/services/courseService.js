export const listCourses = async() => {
    try{
        const request = await fetch('http://10.147.19.29:8080/api/courses', {
            method: 'GET',
            headers:{
                "Content-Type":"application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
        })

        const response = await request.json();
        return { response, success: true };

    } catch (error) {
        return { error, success: false };
    }
}

export const addCourse = async(name,credits) => {
    try{
        const body = { name, credits };
        console.log("Enviando:", body);
        const request = await fetch('http://10.147.19.29:8080/api/courses', {
            method: 'POST',
            headers:{
                "Content-Type":"application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            body:JSON.stringify({
                name,
                credits
            })
        })

        console.log("Status:", request.status);         // y esto
        const response = await request.json();
        console.log("Respuesta backend:", response);

        return {...response,success:true}

    }catch(error){
        return {error, success:false}
    }
}