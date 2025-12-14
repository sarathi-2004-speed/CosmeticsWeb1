import { Link } from 'react-router-dom';

const NotFoundPage = () => (
  <div className="container py-5 text-center">
    <h1 className="display-5 fw-semibold mb-3">Page not found</h1>
    <p className="text-muted mb-4">
      The page you are looking for may have been moved or no longer exists. Discover our latest beauty picks instead.
    </p>
    <Link to="/" className="btn btn-primary">
      Return Home
    </Link>
  </div>
);

export default NotFoundPage;

