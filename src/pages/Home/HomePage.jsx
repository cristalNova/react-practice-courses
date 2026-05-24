import Navbar from "../../components/Navbar/Navbar";
import { useAuthContext } from "../../hooks/useAuthContext";

const HomePage = () => {
    const { user } = useAuthContext();

    return (
        <>
            <Navbar />
            <main>
                <h1>Bienvenido, {user.email}</h1>
            </main>
        </>
    );
};

export default HomePage;