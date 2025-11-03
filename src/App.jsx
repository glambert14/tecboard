import './App.css';
import { EventForm } from './components/EventForm';
import { Theme } from './components/Theme';
import { Banner } from './components/Banner';
import { EventCard } from './components/EventCard';
import { useState } from 'react';

function App() {

  const themes = [
    {
      id: 1,
      name: "front-end"
    },
    {
      id: 2,
      name: "back-end"
    },
    {
      id: 3,
      name: "devops"
    },
    {
      id: 4,
      name: "inteligencia articial"
    },
    {
      id: 5,
      name: "front-end"
    },
    {
      id: 6,
      name: "cloud"
    },
  ]

  const [events, setEvents] = useState([
    {
      image: 'https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_1.png',
      theme: themes[0],
      date: new Date(),
      title: 'Mulheres no Front'
    }
  ])

  function addEvent(event) {
    // events.push(event)
    // console.log('Eventos: ', events)
    setEvents([...events, event])
  }

  return (
    <main>
      <header>
        <img src="/logo.png" alt="" />
      </header>
      <Banner />
      <EventForm themes={themes} whenSubmitting={addEvent} />
      <section className="container">
        {themes.map(function (theme) {
          if (!events.some(function(event) {
            return event.theme.id == theme.id
          })) {
            return null
          }
          return (
            <section key={theme.id}>
              <Theme theme={theme} />
              <div className="events">
                {events
                  .filter(function (event) {
                    return event.theme.id == theme.id
                  })
                  .map(function (event, index) {
                    return <EventCard event={event} key={index} />
                  })}
              </div>
            </section>
          )
        })}
      </section>
    </main>
  )
}

export default App
