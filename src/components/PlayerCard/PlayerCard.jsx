export default function PlayerCard(props) {
  return (
    <div className="card">
        <img src={props.image_url} className="card-img-top" alt={props.name} />
        <div className="card-body">
            <h5 className="card-title">{props.name}</h5>
            <p className="card-text">Date of birth: {props.birth_date}</p>
            <p className="card-text">World Championships: {props.world_ch_won}</p>
            <a href={props.profile_url}>Wikipedia Profile</a>
            <a href="#" className="btn btn-primary">Go somewhere</a>
        </div>
    </div>
  )
}
