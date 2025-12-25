import { useState } from 'react';
import ListGroup from 'react-bootstrap/ListGroup';

function SideNavigation({items, activeItemId, onItemClick}) {

    const listItems = items.map(item =>
        <ListGroup.Item as="li" key={item.id} className={activeItemId === item.id ? 'active' : ''} onClick={() => {onItemClick(item.id)}}>{item.name}</ListGroup.Item>
    );

    return (
        <ListGroup as="ul">{listItems}</ListGroup>
  );
}

export default SideNavigation;