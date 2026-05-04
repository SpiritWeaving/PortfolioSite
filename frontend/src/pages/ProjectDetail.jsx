import {useParams, Link} from 'react-router-dom'

function ProjectDetail() {
     const {id} = useParams() //Получаем параметр из url
     return <div>Вы смотрите проект с ID: {id}</div>
}

export default ProjectDetail
