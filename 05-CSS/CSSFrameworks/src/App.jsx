import React from 'react';
import Card from 'react-bootstrap/Card'



const App = () => {
  
  return (
    // Usanso o BootStrap
    // <div className='card bg-dark text-white m-5' style={{maxWidth: '18rem'}}>
    //   <div className='card-header'>Notebook</div>
    //   <div className='card-body'>
    //     <h5 className='card-title'>R$ 2.500,00</h5>
    //     <p className='card-text'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem libero alias expedita exercitationem soluta quasi, rerum porro! Fugit qui maxime aperiam unde vero, temporibus deleniti perferendis enim. Accusamus, ea error.</p>
    //   </div>
    // </div>

    // Usanso o BootStrap React Native
    <Card bg="dark" text='white' className='m-5'style={{maxWidth: '18rem'}}>
      <Card.Header>
        Notebook
      </Card.Header>

      <Card.Body>
        <Card.Title>R$ 2500</Card.Title>
         <Card.Text>Lorem</Card.Text>
      </Card.Body>
    </Card>
  )
}

export default App