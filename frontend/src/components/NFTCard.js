import React from 'react';

const NFTCard = ({ nft, onClick }) => {
  return (
    <div onClick={onClick} style={{cursor: 'pointer', border: '1px solid #333', borderRadius: '12px', padding: '16px'}}>
      <img src={nft.image} alt={nft.name} style={{width: '100%', borderRadius: '8px'}} />
      <h3>{nft.name}</h3>
      <p>{nft.price} BGSC</p>
    </div>
  );
};

export default NFTCard;
