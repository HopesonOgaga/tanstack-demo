import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { saveFavoritePokemonFn } from '../server/pokemon'
import { useServerFn } from '@tanstack/react-start'
export const Route = createFileRoute('/favorite')({
  component: FavouritePage,
})

function FavouritePage() {
   const [name , setName] = useState ("")
   const [status, setStatus] = useState("")

   const saveFavoritePokemon  =  useServerFn(saveFavoritePokemonFn)

   const handleSubmit = async (e : React.FormEvent) =>{
    e.preventDefault()
    setStatus("Saving...")

    await saveFavoritePokemon({ data :name })
   }
   return <main className='page-wrap px-4 pb-8 pt-14 '>

    <h1 className='text-2xl font-bold mb-4'>Save your favorite Pokemon</h1>
    <form onSubmit= {handleSubmit} className='space-y-4'> 
        <input
        type='text'
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder='Enter Pokemon name'
        />
        <button type = "submit" className = "bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded">
          Save Favorite
        </button>

        <p className='text-green-500'>{status}</p>
    </form>
   </main>
}
