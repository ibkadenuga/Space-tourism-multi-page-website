
import React from 'react'

const Leftcrew = ({ data, current, setCurrent }) => {
  const crew = ['doug', 'mark', 'victor', 'anousheh']

  return (
    <div className='text-white w-full md:w-1/2 pt-18 sm:pt-10 md:pt-16 lg:pt-20 h-fit flex flex-col justify-between gap-8'>
      <div>
        <h3 className='text-sm text-gray-400'>{data && data.title}</h3>
        <h2 className='text-5xl mb-3'>{data && data.name}</h2>
        <p className='text-[12px] w-70'>{data && data.description}</p>
      </div>

      <div className="flex gap-3">
        {crew.map((person) => (
          <button
            key={person}
            onClick={() => setCurrent(person)}
            className={`w-3 h-3 rounded-full transition-all duration-300
              ${current === person
                ? 'bg-white scale-125'
                : 'bg-gray-500 hover:bg-gray-300'
              }`}
            aria-label={`Select ${person}`}
          />
        ))}
      </div>
    </div>
  )
}

export default Leftcrew
