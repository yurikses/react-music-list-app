import { useState } from 'react'
import './App.css'
import {MusicItem} from "./components/music-item.tsx";

export type MusicItem = {
  id: string,
  href: string,
  title: string,
  genre: string,
  author: string,
  duration: number,
  isFavorite: boolean,
}

const TestMusicItems: MusicItem[] = [
  {id: crypto.randomUUID(), href:'http://example.com/music', genre: 'Фонк', author: 'MC pricol', title: 'Моя любовь', duration: Math.max(100,Math.random()*300), isFavorite: false},
  {id: crypto.randomUUID(), href:'http://example.com/music',genre: 'Фонк', author: 'MC pricol', title: 'Моя любовь', duration: Math.max(100,Math.random()*300), isFavorite: false},
  {id: crypto.randomUUID(), href:'http://example.com/music',genre: 'Фонк', author: 'MC pricol', title: 'Моя любовь', duration: Math.max(100,Math.random()*300), isFavorite: false},
  {id: crypto.randomUUID(), href:'http://example.com/music',genre: 'Фонк', author: 'MC pricol', title: 'Моя любовь', duration: Math.max(100,Math.random()*300), isFavorite: false},
  {id: crypto.randomUUID(), href:'http://example.com/music',genre: 'Фонк', author: 'MC pricol', title: 'Моя любовь', duration: Math.max(100,Math.random()*300), isFavorite: false},
  {id: crypto.randomUUID(), href:'http://example.com/music',genre: 'Фонк', author: 'MC pricol', title: 'Моя любовь', duration: Math.max(100,Math.random()*300), isFavorite: false},
  {id: crypto.randomUUID(), href:'http://example.com/music',genre: 'Фонк', author: 'MC pricol', title: 'Моя любовь', duration: Math.max(100,Math.random()*300), isFavorite: false},
  {id: crypto.randomUUID(), href:'http://example.com/music',genre: 'Фонк', author: 'MC pricol', title: 'Моя любовь', duration: Math.max(100,Math.random()*300), isFavorite: false},
  {id: crypto.randomUUID(), href:'http://example.com/music',genre: 'Фонк', author: 'MC pricol', title: 'Моя любовь', duration: Math.max(100,Math.random()*300), isFavorite: false},
  {id: crypto.randomUUID(), href:'http://example.com/music',genre: 'Фонк', author: 'MC pricol', title: 'Моя любовь', duration: Math.max(100,Math.random()*300), isFavorite: false},
]



function App() {
 const [music, setMusic] = useState<MusicItem[]>(TestMusicItems)
const handleLike= (id: string) => {
   setMusic(prevState => {
     return prevState.map((music: MusicItem)=> {
         if (music.id === id) {
           return {...music, isFavorite: !music.isFavorite}
         }
         return music;
       }
     )
   })
}
  return (
    <div >
      <div className="flex gap-5 min-w-[60%] max-w-[90%] mx-auto">
        <div className=" grid grid-cols-2 gap-5 w-[70%] h-fit">
          <h1 className='col-span-2 text-center font-bold text-lg mt-1'>Список музыки</h1>
          {music.map((item: MusicItem) => {
            if (item.isFavorite) {
              return ('')
            }
            return (<MusicItem /*onLike={}*/  handleLike ={handleLike} href={item.href} id={item.id} author={item.author} genre={item.genre} title={item.title} duration={item.duration} isFavorite={item.isFavorite}/>)
          })}

        </div>
        <div className='w-[30%]  p-1 '>

          <h2 className='col-span-2 text-center font-bold text-lg mt-1'>Ваши избранные треки</h2>
          <div>
            {music.map((item: MusicItem) => {
              if (!item.isFavorite) {
                return ('')
              }
              return (<MusicItem /*onLike={}*/ handleLike={handleLike}  href={item.href} id={item.id} author={item.author} genre={item.genre} title={item.title} duration={item.duration} isFavorite={item.isFavorite}/>)
            })}
          </div>
        </div>
      </div>

    </div>
  )
}

export default App
