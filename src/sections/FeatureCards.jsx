import { focusAreas } from '../constants'
// What I focus on, drawn from the projects above
const FeatureCards = () => {
  return (
    <div className="w-full padding-x-lg">
        <div className="mx-auto grid-3-cols">
            {focusAreas.map(({title, desc})=>(
                <div key ={title} className='card-border rounded-xl p-8 flex flex-col gap-4' >
                    <h3 className='text-white text-2xl font-semibold'>
                        {title}
                    </h3>
                    <p className="text-white-50 text-lg ">{desc}</p>
                </div>
            ))}
        </div>
    </div>
  )
}

export default FeatureCards
