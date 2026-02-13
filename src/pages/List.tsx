import axios from 'axios';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { id } from 'zod/locales';

type Movie = {
     id: string,
     title: string,
     poster: string,
     duration: number,
     category: string,  
};


function ListPage() {
  const [movies , setMovies] = useState<Movie[]>([]);

  useEffect(()=>{
    const getAll = async () => {
      try {
        const {data} = await axios.get("http://localhost:3000/movies");
        console.log(data);
        setMovies(data);
      } catch (error) {
        console.log(error)
      }
    };
    getAll();
  },[]);

  const handleDelete = async (id : string) =>{
     const yes = window.confirm("Ban co muon xoa k");
     if(!yes) return;

     try {
      await axios.delete(`http://localhost:3000/movies/${id}`)
      setMovies(movies.filter(item => item.id !== id) )
     } catch (error) {
      console.log(error)
     }
  }
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">Danh sách</h1>

      <div className="overflow-x-auto">
        <table className="w-full border border-gray-300 rounded-lg">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 border border-gray-300 text-left">ID</th>
              <th className="px-4 py-2 border border-gray-300 text-left">
                Title
              </th>
              <th className="px-4 py-2 border border-gray-300 text-left">
                Poster
              </th>
              <th className="px-4 py-2 border border-gray-300 text-left">
              Duration              </th>
              <th className="px-4 py-2 border border-gray-300 text-left">
              Category              </th>
              <th className="px-4 py-2 border border-gray-300 text-left">
                Actions
              </th>
             
            </tr>
          </thead>

          <tbody>
            {movies.map(item => (
 <tr className="hover:bg-gray-50">
 <td className="px-4 py-2 border border-gray-300">{item.id}</td>
 <td className="px-4 py-2 border border-gray-300">{item.title}</td>
 <td className="px-4 py-2 border border-gray-300">{item.poster}</td>
 <td className="px-4 py-2 border border-gray-300">{item.duration}</td>
 <td className="px-4 py-2 border border-gray-300">{item.category}</td>
 <td className="px-4 py-2 border border-gray-300">
  <button className='px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 mr-2' onClick={() => handleDelete(item.id)}>Delete</button>
  <Link className='px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 mr-2' to={`/edit/${item.id}`}>Sua</Link>
 </td>

</tr>
            ))}
           
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ListPage;
