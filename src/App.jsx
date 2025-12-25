import { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import Navigation from './components/Navigation';
import SideNavigation from './components/SideNavigation';
import MainContent from './components/MainContent';
import './App.css';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

function App() {

  // List out page navigation items
  const [items] = useState([
    { id: 1, name: 'Dashboard' },
    { id: 2, name: 'Loads' },
    { id: 3, name: 'Dispatch' },
    { id: 4, name: 'Drivers' },
    { id: 5, name: 'Trucks' },
    { id: 6, name: 'Invoices' },
    { id: 7, name: 'Expenses' },
    { id: 8, name: 'Reports' },
    { id: 9, name: 'Documents' },
    { id: 10, name: 'Settings' }
  ])

  // Define active state in parent (here)
  // State to track the ID of the active item
  const [activeItemId, setActiveItemId] = useState(1);

  // Event handler to update the active item state
  function handleItemClick(id) {

    if(id === activeItemId) {
        setActiveItemId(0);
    } else {
        setActiveItemId(id);
      }
  }

  return (
    <>
      <Navigation />
      <Container className='wrapper'>
        <Row>
          <Col xs={2}>
            <SideNavigation items={items} activeItemId={activeItemId} onItemClick={handleItemClick}/>
          </Col>
          <Col>
             <MainContent activeItemId={activeItemId}/>
          </Col>
        </Row>
      </Container>
    </>
  )
}

export default App
