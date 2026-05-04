import {useState} from 'react'
import ProjectCard from '../components/ProjectCard'
import closed_tag from '../assets/closed_tag.png'
import oblique from '../assets/oblique.png'
import hard from '../assets/hard.png'
import look_at from '../assets/look_at.png'
import gallery from '../assets/gallery.png'
import perfect from '../assets/perfect.png'

/* Тестовые данные (позже загрузим из API) */
const projects = [
    {id: 1, name: 'Закрывающий тег', description: 'Адаптивный сайт, похожий на ленту постов в мессенджере.',
        image: closed_tag},
    {id: 2, name: 'Карты подскажут', description: 'Сайт с резиновой версткой и использованием псевдоэлементов.',
        image: oblique},
    {id: 3, name: 'Посмотри в окно', description: 'Сайт, написанный на чистом js с использованием шаблонов',
        image: look_at},
    {id: 4, name: 'Сложно сосредоточиться', description: 'Крайне сложный для верстки сайт, много медиа-запросов.',
        image: hard},
    {id: 5, name: 'Оно тебе надо', description: 'Сайт аукциона с картинами без адаптивного дизайна.',
        image: gallery},
    {id: 6, name: 'Сделать идеально', description: 'Мини-сайт с анимацией из видео-фрейма.',
        image: perfect},
]

function Projects(){
    const [search, setSearch] = useState('');
    const filteredProjects = projects.filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
    return (
        <div>
            <h1 className="content-heading">Страница с проектами</h1>
            <p className="content-paragraph">На этой странице представлены наилучшие, по моему мнению,
                проекты.</p>
            <p className="content-paragraph">Для меня было очень приятно работать с ними )</p>

            <input type="text" placeholder="Поиск..." value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{padding: '0.5rem', width:'200px', marginBottom: '1rem',
                fontFamily: 'inherit', fontSize: 'inherit', marginTop: '1rem'}} name="search"/>

            <div style={{"display": "flex", justifyContent: "center",
                marginBottom: '1rem', gap: '40px', flexWrap: 'wrap'}}>
                 {filteredProjects.map(project => (
                 <ProjectCard
                    key={project.id}
                    id={project.id}
                    name={project.name}
                    description={project.description}
                    image={project.image}
                 />
                 ))}
            </div>
        </div>
    )
}

export default Projects