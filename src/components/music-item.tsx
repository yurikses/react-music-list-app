import {type MusicItem} from '../App.tsx'

type MusicItemProp = {
  id: string,
  title: string,
  genre: string,
  author: string,
  duration: number,
  href: string,
  isFavorite: boolean,
  handleLike: (id: string) => void,
}

export function MusicItem({id, title, duration, genre, author, href,  isFavorite, handleLike} : MusicItemProp) {

  return (
    <div  className="flex flex-col p-3 text-sm bg-gray-100/50 rounded-md shadow min-w-[250px]">
      <h2 className="text-center font-semibold text-lg mb-2">
        {author} - {title}
      </h2>
      <div className="flex justify-between">
        <div>
          <p >Жанр: {genre}</p>
          <p className='text-xs font-bold'>{Math.floor(duration/60)} мин. {Math.ceil(duration%60)} сек.</p>
        </div>
        <a className='font-bold text-blue-500 hover:text-black/70 min-w-[33%] text-center' href={href}>Послушать трек</a>
        <div>
          {isFavorite ? (<button className="bg-red-500 rounded-md p-2 text-xs text-white hover:bg-red-500/75" onClick={()=>handleLike(id)}>Удалить</button>) : (<button className="bg-yellow-500 rounded-md p-2 text-xs text-white hover:bg-yellow-500/75" onClick={()=>handleLike(id)}>В избранное</button>)}

        </div>
      </div>

    </div>
  )
}