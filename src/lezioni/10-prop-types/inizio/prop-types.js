import React from "react";
import { datiIncompleti } from "../../../data";
import propTypes from "prop-types"
const defaultImage =
  "https://dl.airtable.com/.attachments/5b3ad76dfd6ca5e31810cb99141c7ede/69829b2f/pexels-dominika-roseclay-1139785.jpg";


const PropComponent = () => {
  return (
    <div>
      {
        datiIncompleti.map(el=>{
          return <Prodotto key={el.id} {...el}/>
        })
      }
    </div>
  );
};

const Prodotto = ({ nome, prezzo, image }) => {
  const img = image && image.url
  return <article className="card shadow my-3 p-2">
    singolo componente
    <div className="card-body">
      <img  src={img || defaultImage} className="card-img-top"/>
      <div className="card-text">
        <h4 className="card-title" >
        {nome}
        </h4>
        <p className="card-subtitle"> € {prezzo}</p>
      </div>
    </div>

  </article>;
};

Prodotto.propTypes = {
  nome:propTypes.string.isRequired,
  prezzo:propTypes.number.isRequired,
  image:propTypes.object.isRequired,
}
Prodotto.defaultProps={
  nome:'divano default prop',
  prezzo: 17.99,
}
export default PropComponent;
