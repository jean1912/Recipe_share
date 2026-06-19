import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import Login from './pages/Login';
import Registration from './pages/Registration';
import Menu from './components/Menu';
import FavoritesPage  from './components/FavoritesPage';
import Home from './pages/Home';
import Ingrediants from './components/ingrediants/Ingrediants.jsx';
import Recipe from './components/Recipe/Recipe.jsx';
import ShareRecipe from './components/Recipe/ShareRecipeForm.jsx';
import { getToken } from './utility/Utility'; // import the getToken function

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = getToken(); // Check if the token exists in localStorage
    setIsAuthenticated(!!token); // If token exists, set authentication state to true
  }, []);

  return (
    <Router>
      {isAuthenticated && <Menu />}
      <Container>
        <Routes>
          {!isAuthenticated ? (
            <>
              <Route path="/registration" element={<Registration />} />
              <Route path="/login" element={<Login />} />
              <Route path="*" element={<Navigate to="/registration" />} />
            </>
          ) : (
            <>
              <Route path="/" element={<Home />} />
              <Route path="/Ingrediants" element={<Ingrediants />} />
              <Route path="/Recipe" element={<Recipe />} />
              <Route path="/ShareRecipeForm" element={<ShareRecipe />} />
              <Route path="/FavoritesPage" element={<FavoritesPage />} />
              <Route path="*" element={<Navigate to="/" />} />
            </>
          )}
        </Routes>
      </Container>
    </Router>
  );
};

export default App;
