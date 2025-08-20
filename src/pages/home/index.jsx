import React from 'react'
import CarouselMovie from './components/CarouselMovie';
import ListMovie from './components/ListMovie';
import Section from '../../HOC/Section';
const HomePage = () => {

  return (
    <div>
        <CarouselMovie />
      <Section>
        <ListMovie />
      </Section>
    </div>
  )
}


export default HomePage



