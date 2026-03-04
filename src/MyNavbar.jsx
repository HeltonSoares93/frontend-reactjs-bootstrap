import reactLogo from './assets/react.svg';
import { Container, Navbar } from 'react-bootstrap';
function MyNavbar() {
  return (
    <Navbar bg="dark" data-bs-theme="dark" className='mb-4'>
      <Container>
        <Navbar.Brand href="#">
          <img src={reactLogo} alt="Logo" width="30" height="30" />
        </Navbar.Brand>
      </Container>

      <Container className='justify-content-center gap-2'>
        <a className="btn btn-primary" href="#">Equipe</a>
        <a className="btn btn-success" href="#">Projetos</a>
        <a className="btn btn-warning" href="#">Tarefas</a>
        <a className="btn btn-danger" href="#">Dashboard</a>
      </Container>
    </Navbar>
  );
}

export default MyNavbar;