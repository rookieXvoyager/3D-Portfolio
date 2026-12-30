import { focusAreas } from '../constants'
// What I focus on, drawn from the projects above
const FeatureCards = () => {
  return (
    <div className="w-full padding-x-lg">
        <div className="mx-auto grid-3-cols">
            {focusAreas.map(({title, desc})=>(
                <div key ={title} className='card-border spotlight relative rounded-xl p-8 flex flex-col gap-4' >
                    <h3 className='text-ink text-2xl font-semibold'>
                        {title}
                    </h3>
                    <p className="text-soft text-lg ">{desc}</p>
                </div>
            ))}
        </div>
    </div>
  )
}

export default FeatureCards
