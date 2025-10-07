import './App.css'
import 'bootstrap/dist/css/bootstrap.css';
import kwadrat from './assets/kwadrat.png';
import trojkat from './assets/trojkat.png';

function App() {


  return (
    <div className="container text-center my-4">
      <h1>FIGURY</h1>
      <div className="row mt-4">
        <div className="col-lg-4 col-md-6 col-12 mb-4">
          <div className="p-3 border border-secondary h-100">
            <a href="#" className="text-decoration-none text-dark">
              <img src={kwadrat} alt="Kwadrat" className="mb-3" />
              <h3 className="fw-bold">Kwadrat</h3>
            </a>
            <p>Kwadrat składa się z 4 równych boków i kątów prostych.</p>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 col-12 mb-4">
          <div className="p-3 border border-secondary h-100">
            <a href="#" className="text-decoration-none text-dark">
              <img src={trojkat} alt="Trójkąt" className="mb-3" />
              <h3 className="fw-bold">Trójkąt</h3>
            </a>
            <p>Trójkąt to figura zbudowana z trzech boków.</p>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 col-12 mb-4">
          <div className="p-3 border border-secondary h-100">
            <a href="#" className="text-decoration-none text-dark">
              <img src={kwadrat} alt="Kwadrat" className="mb-3" />
              <h3 className="fw-bold">Kwadrat</h3>
            </a>
            <p>Kwadrat składa się z 4 równych boków i kątów prostych.</p>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 col-12 mb-4">
          <div className="p-3 border border-secondary h-100">
            <a href="#" className="text-decoration-none text-dark">
              <img
                src={kwadrat} alt="Kwadrat" className="mb-3" />
              <h3 className="fw-bold">Kwadrat</h3>
            </a>
            <p>Kwadrat składa się z 4 równych boków i kątów prostych.</p>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 col-12 mb-4">
          <div className="p-3 border border-secondary h-100">
            <a href="#" className="text-decoration-none text-dark">
              <img src={kwadrat} alt="Kwadrat" className="mb-3" />
              <h3 className="fw-bold">Kwadrat</h3>
            </a>
            <p>Kwadrat składa się z 4 równych boków i kątów prostych.</p>
          </div>
        </div>
        <div className="col-lg-4 col-md-6 col-12 mb-4">
            <div className="p-3 border border-secondary h-100">
              <a href="#" className="text-decoration-none text-dark">
                <img src={kwadrat} alt="Kwadrat" className="mb-3" />
                <h3 className="fw-bold">Kwadrat</h3>
              </a>
              <p>Kwadrat składa się z 4 równych boków i kątów prostych.</p>
            </div>
          </div>
      </div>
      <footer className="bg-light">
        <p>Wykonał: Paweł</p>
      </footer>
    </div>
  )
}

export default App
