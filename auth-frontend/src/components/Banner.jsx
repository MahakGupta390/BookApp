import React from 'react'

function Banner() {
  return (
    <>
    <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 flex flex-col md:flex-row">
        <div className='md:w-1/2 mt-12 md:mt-32'>
        <div className="space-y-11">
        <h1 className='text-4xl font-bold'>Welcomes here to learn something new!!!</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Blanditiis earum veniam 
          accusantium rem molestias ipsa modi dicta vitae. Hic quia nulla dolores repellendus
           itaque corporis repudiandae, ratione distinctio facere possimus.
          Pariatur explicabo ratione eaque aliquid nesciunt commodi enim, soluta illum
           obcaecati impedit mollitia officia, facilis aperiam? Iste in recusandae error.
            </p>
            <button className="btn btn-secondary">Secondary</button>
            </div>
            </div>
        <div className='md:w-1/2'>Right</div>
    </div>
    </>
  )
}

export default Banner