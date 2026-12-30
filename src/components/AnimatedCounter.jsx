import CountUp from 'react-countup'
import { counterItems } from '../constants'
import useInView from '../hooks/useInView'
import { useReducedMotion } from '../hooks/useVisualPreferences'

const AnimatedCounter = () => {
  const reducedMotion = useReducedMotion();
  const [ref, inView] = useInView({ rootMargin: '0px 0px -10% 0px', once: true });

  return (
    <div id="counter" ref={ref} className="padding-x-lg">
      <div className="mx-auto grid-4-cols">
            {counterItems.map(({label, value, decimals=0, suffix})=>(
                <div key={label} className="card-border spotlight relative rounded-xl p-6 md:p-10 flex flex-col justify-center">
                    <div className='text-5xl font-bold mb-2 tabular-nums'>
                        {reducedMotion
                            ? value.toFixed(decimals)
                            : inView
                                ? <CountUp end={value} decimals={decimals} duration={2}/>
                                : (0).toFixed(decimals)}
                        {suffix}
                    </div>
                    <div className ="text-soft text-lg">{label}</div>
                </div>
            ))}
      </div>
    </div>
  )
}

export default AnimatedCounter
