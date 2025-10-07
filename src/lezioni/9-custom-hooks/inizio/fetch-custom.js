import React, { useEffect, useState } from "react";
import useFetch from "./useFetch.js";  
const url = "https://jsonplaceholder.typicode.com/users";
const postUrl = "https://jsonplaceholder.typicode.com/posts";

const FetchComponents = () => {
  const {data,isLoading} = useFetch(url)
  return (
    <div>
      {isLoading ? (
        <h3>Loading....</h3>
      ) : (
        <div>
          {data.map((el) => {
            const { id, name, phone } = el;
            return (
              <div key={id} className="users bg-white p-4 shadow rounded">
                <h3>{name}</h3>
                <h5>{phone}</h5>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

const Post = ()=>{
  
}

export default FetchComponents;
