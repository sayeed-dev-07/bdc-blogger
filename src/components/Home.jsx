import React, { useContext } from 'react';
import Card from './Card';
import { useNavigate } from 'react-router';
import BlogContext from './BlogContext';
import Sidebar from './Sidebar';
BlogContext

const Home = () => {
  const { error, data, loading } = useContext(BlogContext);
  const navigate = useNavigate();

  if (error) return <div>Something went wrong</div>;
  if (loading) return <div>Loading...</div>;

  function handleClick(id) {
    navigate(`/blogs/${id}`);
  }

  return (
    <div className="px-[10%] py-[5%] bg-[#fffcf8] flex  gap-x-12">
      <div className='grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-x-8 gap-y-6'>
        {data.map((item) => (
        <Card key={item.id} obj={item} func={handleClick} />
      ))}
      </div>
      <div>
            <Sidebar handleClick={handleClick}/>
      </div>
    </div>
  );
};

export default Home;
