
import { Form } from 'react-bootstrap';
import { Col } from 'react-bootstrap';
import { Row } from 'react-bootstrap';
import { Button } from 'react-bootstrap';

function FormUser({ formData, handleChange, handleSave }) {

  return (
    <>
      <Form onSubmit={handleSave}>
        <Row>
          <Col md={8}>
            <Form.Group className='mb-3'>
              <Form.Label>Nome</Form.Label>
              <Form.Control
                name='nome'
                value={formData.nome}
                onChange={handleChange}
                type='text' placeholder="Digite seu nome" />
            </Form.Group>
          </Col>
        </Row>
        <Row>
          <Col md={5}>
            <Form.Group className='mb-3'>
              <Form.Label>E-mail</Form.Label>
              <Form.Control
                name='email'
                value={formData.email}
                onChange={handleChange}
                type='email' placeholder="seu_email@email.com" />
            </Form.Group>
          </Col>
          <Col md={3}>
            <Form.Group className='mb-3'>
              <Form.Label>CPF</Form.Label>
              <Form.Control
                name='cpf'
                value={formData.cpf}
                onChange={handleChange}
                type='text' placeholder="Apenas números" />
            </Form.Group>
          </Col>
        </Row>
        <Row>
          <Col md={8}>
            <Form.Group className='mb-3'>
              <Form.Label>Endereço</Form.Label>
              <Form.Control
                name='endereco'
                value={formData.endereco}
                onChange={handleChange}
                type='text' placeholder="Logradouro (Avenida, Rua, Travessa...)" />
            </Form.Group>
          </Col>
        </Row>
        <Row>
          <Col md={2}>
            <Form.Group className='mb-3'>
              <Form.Label>CEP</Form.Label>
              <Form.Control
                name='cep'
                value={formData.cep}
                onChange={handleChange}
                type='text' placeholder="00000000" />
            </Form.Group>
          </Col>
          <Col md={3}>
            <Form.Label>Bairro</Form.Label>
            <Form.Control
              name='bairro'
              value={formData.bairro}
              onChange={handleChange}
              type='text' placeholder="" />
          </Col>
          <Col md={3}>
            <Form.Label>Cidade</Form.Label>
            <Form.Control
              name='cidade'
              value={formData.cidade}
              onChange={handleChange}
              type='text' placeholder="" />
          </Col>
        </Row>
        <Button type='submit' className='btn btn-success'>Salvar</Button>
      </Form>
    </>
  )
}

export default FormUser;