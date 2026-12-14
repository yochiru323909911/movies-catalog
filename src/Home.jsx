import { NavLink } from "react-router";

const Home = () => {
  return (
    <div>  
        <h1>Movie Catalog</h1>
        <NavLink to="/movies">Go to Movies</NavLink>
    </div>)
}

export default Home;