function Image({item}) {

    return (
      <>
        <div className="card">
          <img 
            src={item.image}
            alt={item.title}
          />
          <p className="img">{item.title}</p> {/* Descriptive text can go in a <p> or <figcaption> */}
        </div>
      </>
    );
  }
  
  export default Image;
  