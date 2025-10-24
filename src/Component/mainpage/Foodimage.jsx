

const Foodimage = (props) => {
  return (
    <div className="foodimage">
      <div className="foodimagesection">
        <img src={props.image} alt="fod image" />
      </div>
       
      <div>
       <h3>{props.food}</h3>
      </div>
    </div>
  )
}

export default Foodimage