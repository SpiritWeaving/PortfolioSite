import {useParams, Link} from 'react-router-dom'
import './ProjectCard.css'

function ProjectCard({id, name, description, image}){
    return (
        <div className = "project-card">
            <header className="card-header">
                <p>{name}</p>
            </header>
            <div className="card-image-container">
                <img src={image} className="card-image" />
            </div>
            <p className="card-paragraph">{description}</p>
            <Link to={`/projects/${id}`}>Подробнее</Link>
        </div>
    )
}

export default ProjectCard
