function FileDetailsCard({ details }) {
  return (
    <div>

      <div className="section">

        <h3>Classes</h3>

        <ul>
          {details.classes.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

      </div>

      <div className="section">

        <h3>Methods</h3>

        <ul>
          {details.methods.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

      </div>

      <div className="section">

        <h3>Functions</h3>

        <ul>
          {details.functions.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

      </div>

    </div>
  );
}

export default FileDetailsCard;