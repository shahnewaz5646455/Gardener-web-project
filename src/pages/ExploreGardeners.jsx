
import { Authcontext } from '../contexts/Authprovider'
import GardenersList from './GardenersList'

export default function ExploreGardeners() {
    
  return (
    <div className='flex flex-col justify-center items-center min-h-screen'>
      
      <GardenersList></GardenersList>
    </div>
  )
}
