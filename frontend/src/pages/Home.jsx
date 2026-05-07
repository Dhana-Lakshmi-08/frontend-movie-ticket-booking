import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="container d-flex min-vh-100 align-items-center justify-content-center">
      <div className="card shadow-sm p-4 p-md-5 border-0 w-100" style={{ maxWidth: '480px' }}>
        <div className="text-center">
          <h1 className="display-5 fw-bold">CineSphere 🎬</h1>
          <p className="lead text-muted mb-4">Book your favorite movies</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
