const isEnabled = process.env.REACT_APP_FEATURE_TOGGLE === "true";
function Loading(){
    return (
    isEnabled ? <div className="d-flex justify-content-center align-items-center" style={{ height: "50vh" }}>
      <div className="spinner-border" role="status"></div>
    </div> : <div>Loading...</div> 
  );
}

export default Loading;