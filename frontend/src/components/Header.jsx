// import { useState } from 'react';
// import { Link, NavLink, useNavigate } from 'react-router-dom';
// import { FaShoppingBag, FaHeart, FaUser } from 'react-icons/fa';
// import { useAuth } from '../context/AuthContext.jsx';

// const Header = () => {
//   const { isAuthenticated, user, logout, cartSummary, wishlistItems } = useAuth();
//   const [searchValue, setSearchValue] = useState('');
//   const [isCollapsed, setIsCollapsed] = useState(true);
//   const navigate = useNavigate();

//   const handleSubmit = (event) => {
//     event.preventDefault();
//     const query = searchValue.trim();
//     if (query) {
//       navigate(`/products?search=${encodeURIComponent(query)}`);
//       setSearchValue('');
//       setIsCollapsed(true);
//     }
//   };

//   const handleNavClick = () => {
//     setIsCollapsed(true);
//   };

//   return (
//     // <header className="shadow-sm sticky-top bg-white">
//     //   <nav className="navbar navbar-expand-lg navbar-light container py-3">
//     //     <small className="text-muted">
//     //           {new Date().toUTCString().slice(0, 16)}
//     //         </small>
//     //     <Link className="navbar-brand fw-bold text-uppercase" to="/" onClick={handleNavClick}>
//     //       SS
//     //     </Link>
//          <header className="shadow-sm sticky-top bg-white">
//   <nav className="navbar navbar-expand-lg navbar-light container py-3 d-flex justify-content-between align-items-center">
//     {/* Left side: Date/Time */}
//     <small 
//       className="fw-bold" 
//       style={{ color: "#FF007F" }} // rose colour
//     >
//       {new Date().toUTCString().slice(0, 16)}
//     </small>

//     {/* Right side: Brand with some space from edge */}
//     <Link 
//       className="navbar-brand fw-bold text-uppercase" 
//       to="/" 
//       onClick={handleNavClick}
//       style={{ color: "#000", marginLeft: "20px" }} // konjam space
//     >
//       SS
//     </Link>
//         <button
//           className="navbar-toggler"
//           type="button"
//           onClick={() => setIsCollapsed((prev) => !prev)}
//           aria-controls="navbarSupportedContent"
//           aria-expanded={!isCollapsed}
//           aria-label="Toggle navigation"
//         >
//           <span className="navbar-toggler-icon" />
//         </button>

//         <div className={`collapse navbar-collapse ${!isCollapsed ? 'show' : ''}`}>
//           <ul className="navbar-nav me-auto mb-2 mb-lg-0">
//             <li className="nav-item">
//               <NavLink className="nav-link" to="/" onClick={handleNavClick} end>
//                 Home
//               </NavLink>
//             </li>
//             <li className="nav-item">
//               <NavLink className="nav-link" to="/about" onClick={handleNavClick}>
//                 About
//               </NavLink>
//             </li>
//             <li className="nav-item">
//               <NavLink className="nav-link" to="/products" onClick={handleNavClick}>
//                 Products
//               </NavLink>
//             </li>
//             {isAuthenticated && (
//               <li className="nav-item">
//                 <NavLink className="nav-link" to="/dashboard" onClick={handleNavClick}>
//                   Dashboard
//                 </NavLink>
//               </li>
//             )}
//             {isAuthenticated && user?.is_staff && (
//               <li className="nav-item">
//                 <NavLink className="nav-link" to="/admin" onClick={handleNavClick}>
//                   Admin
//                 </NavLink>
//               </li>
//             )}
//           </ul>
//           <form className="d-flex me-lg-3 mb-3 mb-lg-0" role="search" onSubmit={handleSubmit}>
//             <input
//               className="form-control me-2"
//               type="search"
//               placeholder="Search products"
//               aria-label="Search"
//               value={searchValue}
//               onChange={(event) => setSearchValue(event.target.value)}
//             />
//             <button className="btn btn-outline-primary" type="submit">
//               Search
//             </button>
//           </form>
//           <div className="d-flex align-items-center gap-3">
//             <Link
//               to={isAuthenticated ? '/wishlist' : '/products'}
//               className="text-decoration-none text-dark position-relative"
//               onClick={handleNavClick}
//               aria-label="Wishlist"
//             >
//               <FaHeart size={20} />
//               {isAuthenticated && wishlistItems.length > 0 && (
//                 <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
//                   {wishlistItems.length}
//                 </span>
//               )}
//             </Link>
//             <Link
//               to="/cart"
//               className="text-decoration-none text-dark position-relative"
//               onClick={handleNavClick}
//               aria-label="Cart"
//             >
//               <FaShoppingBag size={20} />
//               {isAuthenticated && cartSummary.total_items > 0 && (
//                 <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-primary">
//                   {cartSummary.total_items}
//                 </span>
//               )}
//             </Link>
//             {isAuthenticated ? (
//               <div className="dropdown">
//                 <button
//                   className="btn btn-outline-secondary dropdown-toggle d-flex align-items-center gap-2"
//                   type="button"
//                   id="profileMenu"
//                   data-bs-toggle="dropdown"
//                   aria-expanded="false"
//                 >
//                   <FaUser />
//                   <span>{user?.first_name || user?.username}</span>
//                 </button>
//                 <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="profileMenu">
//                   <li>
//                     <button
//                       type="button"
//                       className="dropdown-item text-danger"
//                       onClick={() => {
//                         logout();
//                         handleNavClick();
//                       }}
//                     >
//                       Sign out
//                     </button>
//                   </li>
//                 </ul>
//               </div>
//             ) : (
//               <div className="d-flex gap-2">
//                 <Link to="/signin" className="btn btn-outline-primary" onClick={handleNavClick}>
//                   Sign In
//                 </Link>
//                 <Link to="/register" className="btn btn-primary" onClick={handleNavClick}>
//                   Register
//                 </Link>
//               </div>
//             )}
//           </div>
//         </div>
//       </nav>
//     </header>
//   );
// };

// export default Header;

// Header.jsx

// import { useState } from 'react';
// import { Link, NavLink, useNavigate } from 'react-router-dom';
// import { FaShoppingBag, FaHeart, FaUser } from 'react-icons/fa';
// import { useAuth } from '../context/AuthContext.jsx';

// const Header = () => {
//   const { isAuthenticated, user, logout, cartSummary, wishlistItems } = useAuth();
//   const [searchValue, setSearchValue] = useState('');
//   const [isCollapsed, setIsCollapsed] = useState(true);
//   const navigate = useNavigate();

//   const handleSubmit = (event) => {
//     event.preventDefault();
//     const query = searchValue.trim();
//     if (query) {
//       navigate(`/products?search=${encodeURIComponent(query)}`);
//       setSearchValue('');
//       setIsCollapsed(true);
//     }
//   };

//   const handleNavClick = () => setIsCollapsed(true);

//   return (
//     <header className="shadow-sm sticky-top bg-white">
//       <nav className="navbar navbar-expand-lg navbar-light container py-3 d-flex justify-content-between align-items-center">
//         <small className="fw-bold" style={{ color: "#FF007F" }}>{new Date().toUTCString().slice(0, 16)}</small>

//         <Link className="navbar-brand fw-bold text-uppercase" to="/" onClick={handleNavClick} style={{ color: "#000", marginLeft: "20px" }}>SS</Link>

//         <button className="navbar-toggler" type="button" onClick={() => setIsCollapsed((prev) => !prev)}>
//           <span className="navbar-toggler-icon" />
//         </button>

//         <div className={`collapse navbar-collapse ${!isCollapsed ? 'show' : ''}`}>
//           <ul className="navbar-nav me-auto mb-2 mb-lg-0">
//             <li className="nav-item"><NavLink className="nav-link" to="/" onClick={handleNavClick} end>Home</NavLink></li>
//             <li className="nav-item"><NavLink className="nav-link" to="/about" onClick={handleNavClick}>About</NavLink></li>
//             <li className="nav-item"><NavLink className="nav-link" to="/products" onClick={handleNavClick}>Products</NavLink></li>
//             {isAuthenticated && <li className="nav-item"><NavLink className="nav-link" to="/dashboard" onClick={handleNavClick}>Dashboard</NavLink></li>}
//             {isAuthenticated && user?.is_staff && <li className="nav-item"><NavLink className="nav-link" to="/admin" onClick={handleNavClick}>Admin</NavLink></li>}
//           </ul>

//           <form className="d-flex me-lg-3 mb-3 mb-lg-0" role="search" onSubmit={handleSubmit}>
//             <input className="form-control me-2" type="search" placeholder="Search products" aria-label="Search" value={searchValue} onChange={(e) => setSearchValue(e.target.value)} />
//             <button className="btn btn-outline-primary" type="submit">Search</button>
//           </form>

//           <div className="d-flex align-items-center gap-3">
//             <Link to={isAuthenticated ? '/wishlist' : '/products'} className="text-decoration-none text-dark position-relative" onClick={handleNavClick}>
//               <FaHeart size={20} />
//               {isAuthenticated && (wishlistItems?.length || 0) > 0 && <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">{wishlistItems.length}</span>}
//             </Link>

//             <Link to="/cart" className="text-decoration-none text-dark position-relative" onClick={handleNavClick}>
//               <FaShoppingBag size={20} />
//               {isAuthenticated && (cartSummary?.total_items || 0) > 0 && <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-primary">{cartSummary.total_items}</span>}
//             </Link>

//             {isAuthenticated ? (
//               <div className="dropdown">
//                 <button className="btn btn-outline-secondary dropdown-toggle d-flex align-items-center gap-2" type="button" id="profileMenu" data-bs-toggle="dropdown" aria-expanded="false">
//                   <FaUser /> <span>{user?.first_name || user?.username}</span>
//                 </button>
//                 <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="profileMenu">
//                   <li><button type="button" className="dropdown-item text-danger" onClick={() => { logout(); handleNavClick(); }}>Sign out</button></li>
//                 </ul>
//               </div>
//             ) : (
//               <div className="d-flex gap-2">
//                 <Link to="/signin" className="btn btn-outline-primary" onClick={handleNavClick}>Sign In</Link>
//                 <Link to="/register" className="btn btn-primary" onClick={handleNavClick}>Register</Link>
//               </div>
//             )}
//           </div>
//         </div>
//       </nav>
//     </header>
//   );
// };

// export default Header;


// import { useState } from 'react';
// import { Link, NavLink, useNavigate } from 'react-router-dom';
// import { FaShoppingBag, FaHeart, FaUser } from 'react-icons/fa';
// import { useAuth } from '../context/AuthContext.jsx';

// const Header = () => {
//   const { isAuthenticated, user, logout, cartSummary, wishlistItems } = useAuth();
//   const [searchValue, setSearchValue] = useState('');
//   const [isCollapsed, setIsCollapsed] = useState(true);
//   const navigate = useNavigate();

//   const handleSubmit = (event) => {
//     event.preventDefault();
//     const query = searchValue.trim();
//     if (query) {
//       navigate(`/products?search=${encodeURIComponent(query)}`);
//       setSearchValue('');
//       setIsCollapsed(true);
//     }
//   };

//   const handleNavClick = () => setIsCollapsed(true);

//   return (
//     <header className="shadow-sm sticky-top bg-white">
//       <nav className="navbar navbar-expand-lg navbar-light container py-3 d-flex justify-content-between align-items-center">
//         <Link className="navbar-brand fw-bold text-uppercase" to="/" onClick={handleNavClick}>SS</Link>

//         <button className="navbar-toggler" type="button" onClick={() => setIsCollapsed((prev) => !prev)}>
//           <span className="navbar-toggler-icon" />
//         </button>

//         <div className={`collapse navbar-collapse ${!isCollapsed ? 'show' : ''}`}>
//           <ul className="navbar-nav me-auto mb-2 mb-lg-0">
//             <li className="nav-item"><NavLink className="nav-link" to="/" onClick={handleNavClick} end>Home</NavLink></li>
//             <li className="nav-item"><NavLink className="nav-link" to="/about" onClick={handleNavClick}>About</NavLink></li>
//             <li className="nav-item"><NavLink className="nav-link" to="/products" onClick={handleNavClick}>Products</NavLink></li>
//             {isAuthenticated && <li className="nav-item"><NavLink className="nav-link" to="/dashboard" onClick={handleNavClick}>Dashboard</NavLink></li>}
//             {isAuthenticated && user?.is_staff && <li className="nav-item"><NavLink className="nav-link" to="/admin" onClick={handleNavClick}>Admin</NavLink></li>}
//           </ul>

//           <form className="d-flex me-lg-3 mb-3 mb-lg-0" onSubmit={handleSubmit}>
//             <input className="form-control me-2" type="search" placeholder="Search products" value={searchValue} onChange={(e) => setSearchValue(e.target.value)} />
//             <button className="btn btn-outline-primary" type="submit">Search</button>
//           </form>

//           <div className="d-flex align-items-center gap-3">
//             <Link to={isAuthenticated ? '/wishlist' : '/products'} className="position-relative">
//               <FaHeart size={20} />
//               {isAuthenticated && wishlistItems.length > 0 && <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">{wishlistItems.length}</span>}
//             </Link>

//             <Link to="/cart" className="position-relative">
//               <FaShoppingBag size={20} />
//               {isAuthenticated && cartSummary.total_items > 0 && <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-primary">{cartSummary.total_items}</span>}
//             </Link>

//             {isAuthenticated ? (
//               <div className="dropdown">
//                 <button className="btn btn-outline-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown">
//                   <FaUser /> {user?.first_name || user?.username}
//                 </button>
//                 <ul className="dropdown-menu dropdown-menu-end">
//                   <li><button type="button" className="dropdown-item text-danger" onClick={() => { logout(); handleNavClick(); }}>Sign out</button></li>
//                 </ul>
//               </div>
//             ) : (
//               <div className="d-flex gap-2">
//                 <Link to="/signin" className="btn btn-outline-primary">Sign In</Link>
//                 <Link to="/register" className="btn btn-primary">Register</Link>
//               </div>
//             )}
//           </div>
//         </div>
//       </nav>
//     </header>
//   );
// };

// export default Header;

import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { FaShoppingBag, FaHeart, FaUser } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext.jsx';

const Header = () => {
  const { isAuthenticated, user, logout, cartSummary, wishlistItems } = useAuth();
  const [searchValue, setSearchValue] = useState('');
  const [isCollapsed, setIsCollapsed] = useState(true);
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    const query = searchValue.trim();
    if (query) {
      navigate(`/products?search=${encodeURIComponent(query)}`);
      setSearchValue('');
      setIsCollapsed(true);
    }
  };

  const handleNavClick = () => setIsCollapsed(true);

  return (
    <header className="sticky-top shadow-sm" style={{ backgroundColor: '#FFC0CB' }}>
      <nav className="navbar navbar-expand-lg navbar-light container py-3 d-flex justify-content-between align-items-center">
        <Link className="navbar-brand fw-bold text-uppercase" to="/" onClick={handleNavClick}>SS</Link>

        <button className="navbar-toggler" type="button" onClick={() => setIsCollapsed((prev) => !prev)}>
          <span className="navbar-toggler-icon" />
        </button>

        <div className={`collapse navbar-collapse ${!isCollapsed ? 'show' : ''}`}>
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item"><NavLink className="nav-link" to="/" onClick={handleNavClick} end>Home</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/about" onClick={handleNavClick}>About</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/products" onClick={handleNavClick}>Products</NavLink></li>
            {isAuthenticated && <li className="nav-item"><NavLink className="nav-link" to="/dashboard" onClick={handleNavClick}>Dashboard</NavLink></li>}
            {isAuthenticated && user?.is_staff && <li className="nav-item"><NavLink className="nav-link" to="/admin" onClick={handleNavClick}>Admin</NavLink></li>}
          </ul>

          <form className="d-flex me-lg-3 mb-3 mb-lg-0" onSubmit={handleSubmit}>
            <input
              className="form-control me-2 rounded-pill"
              type="search"
              placeholder="Search products"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
            />
            <button className="btn btn-outline-dark rounded-pill" type="submit">Search</button>
          </form>

          <div className="d-flex align-items-center gap-3">
            <Link to={isAuthenticated ? '/wishlist' : '/products'} className="position-relative">
              <FaHeart size={20} />
              {isAuthenticated && wishlistItems.length > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">{wishlistItems.length}</span>
              )}
            </Link>

            <Link to="/cart" className="position-relative">
              <FaShoppingBag size={20} />
              {isAuthenticated && cartSummary.total_items > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-primary">{cartSummary.total_items}</span>
              )}
            </Link>

            {isAuthenticated ? (
              <div className="dropdown">
                <button className="btn btn-outline-dark dropdown-toggle" type="button" data-bs-toggle="dropdown">
                  <FaUser /> {user?.first_name || user?.username}
                </button>
                <ul className="dropdown-menu dropdown-menu-end">
                  <li>
                    <button
                      type="button"
                      className="dropdown-item text-danger"
                      onClick={() => { logout(); handleNavClick(); }}
                    >
                      Sign out
                    </button>
                  </li>
                </ul>
              </div>
            ) : (
              <div className="d-flex gap-2">
                <Link to="/signin" className="btn btn-outline-dark">Sign In</Link>
                <Link to="/register" className="btn btn-dark">Register</Link>
              </div>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
