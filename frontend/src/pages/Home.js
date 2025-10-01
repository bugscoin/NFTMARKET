import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { useAccount } from 'wagmi';
import NFTCard from '../components/NFTCard';
import LoadingSpinner from '../components/LoadingSpinner';

const Container = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 40px 20px;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 60px;
`;

const Title = styled.h1`
  font-size: 48px;
  font-weight: 700;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 16px;
`;

const Subtitle = styled.p`
  font-size: 20px;
  color: #888;
`;

const FilterBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 40px;
  flex-wrap: wrap;
  gap: 16px;
`;

const FilterGroup = styled.div`
  display: flex;
  gap: 12px;
`;

const FilterButton = styled.button`
  padding: 10px 20px;
  border: 2px solid ${props => props.active ? '#667eea' : '#333'};
  background: ${props => props.active ? '#667eea' : 'transparent'};
  color: ${props => props.active ? 'white' : '#888'};
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    border-color: #667eea;
    color: white;
  }
`;

const SearchInput = styled.input`
  padding: 12px 20px;
  border: 2px solid #333;
  background: transparent;
  color: white;
  border-radius: 12px;
  font-size: 14px;
  min-width: 250px;

  &:focus {
    outline: none;
    border-color: #667eea;
  }

  &::placeholder {
    color: #666;
  }
`;

const NFTGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 30px;
  margin-bottom: 60px;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 80px 20px;
  color: #666;

  svg {
    width: 120px;
    height: 120px;
    margin-bottom: 24px;
    opacity: 0.3;
  }

  h3 {
    font-size: 24px;
    margin-bottom: 12px;
  }

  p {
    font-size: 16px;
  }
`;

const Home = () => {
  const navigate = useNavigate();
  const { address } = useAccount();
  const [nfts, setNfts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchNFTs();
  }, [filter]);

  const fetchNFTs = async () => {
    setLoading(true);
    try {
      // NFT fetching logic would go here
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Mock data
      const mockNFTs = Array.from({ length: 8 }, (_, i) => ({
        id: i + 1,
        name: `NFT #${i + 1}`,
        image: '/logo.png',
        price: (Math.random() * 10 + 1).toFixed(2),
        seller: '0x' + '1'.repeat(40),
        listed: Math.random() > 0.5
      }));

      setNfts(mockNFTs);
    } catch (error) {
      console.error('Error fetching NFTs:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredNFTs = nfts.filter(nft => {
    if (filter === 'listed' && !nft.listed) return false;
    if (filter === 'unlisted' && nft.listed) return false;
    if (searchQuery && !nft.name.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    return true;
  });

  return (
    <Container>
      <Header>
        <Title>Discover NFTs</Title>
        <Subtitle>Explore, collect, and sell extraordinary NFTs on BNB Chain</Subtitle>
      </Header>

      <FilterBar>
        <FilterGroup>
          <FilterButton active={filter === 'all'} onClick={() => setFilter('all')}>
            All NFTs
          </FilterButton>
          <FilterButton active={filter === 'listed'} onClick={() => setFilter('listed')}>
            On Sale
          </FilterButton>
          <FilterButton active={filter === 'unlisted'} onClick={() => setFilter('unlisted')}>
            Not Listed
          </FilterButton>
        </FilterGroup>

        <SearchInput
          placeholder="Search NFTs..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </FilterBar>

      {loading ? (
        <LoadingSpinner />
      ) : filteredNFTs.length > 0 ? (
        <NFTGrid>
          {filteredNFTs.map(nft => (
            <NFTCard
              key={nft.id}
              nft={nft}
              onClick={() => navigate(`/nft/${nft.id}`)}
            />
          ))}
        </NFTGrid>
      ) : (
        <EmptyState>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
          </svg>
          <h3>No NFTs Found</h3>
          <p>Try adjusting your filters or search query</p>
        </EmptyState>
      )}
    </Container>
  );
};

export default Home;
