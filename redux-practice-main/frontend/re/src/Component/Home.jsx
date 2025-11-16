import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import Action from '../Redux/Action';

const Home = () => {
  const { products } = useSelector((state) => state.products);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(Action());
  }, [dispatch]);

  return (
    <div>
      {products?.map((item, ind) => (
        <div className="productCart" key={ind}>
          <Link to={`/card/${item._id}`}>
            <img src={item.img} alt="" />
            <p>{item.name}</p>
            <p>{item.price}</p>
            <p>Rs.{item.location}</p>
            <p>{item.time}</p>
            <p>{item.stop}</p>
          </Link>
          <Link to={`/booking/${item._id}`}>
            <button className="btn btn-dark">Book Now</button>
          </Link>
        </div>
      ))}
    </div>
  );
};

export default Home;