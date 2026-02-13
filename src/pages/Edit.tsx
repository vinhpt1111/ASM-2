import { useNavigate, useParams } from "react-router-dom";
import {useForm} from "react-hook-form";
import axios from "axios";
import toast from "react-hot-toast";
import { useEffect } from "react";

type Form = {
  title: string;
  poster: string;
  duration: number;
  category: string;  
};

function EditPage() {
  const nav = useNavigate();
  const {id} = useParams<{id : string}>();
  const {
    register,
    handleSubmit,
    reset,
    formState : {errors},
  } = useForm<Form>(); 
  useEffect(() => {
    const getID = async () => {
      try {
        const {data} = await axios.get(`http://localhost:3000/movies/${id}` );
        reset(data);
      } catch (error) {
        console.log(error);
      }
    };
    if(id){
      getID();
    }
  },[id,reset]);
  
  const onSubmit = async (values : Form) => {
    try {
      await axios.put(`http://localhost:3000/movies/${id}` , values);
      toast.success("Cap nhat thanh cong");
      nav("/list");
    } catch (error) {
      console.log(error);
    }
  }
  
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">Cap nhat </h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Text input */}
        <div>
          <label htmlFor="text" className="block font-medium mb-1">
            Title
          </label>
          <input
          {...register("title")}
            type="text"
            id="text"
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label htmlFor="text" className="block font-medium mb-1">
            Poster
          </label>
          <input
          {...register("poster")}
            type="text"
            id="text"
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label htmlFor="text" className="block font-medium mb-1">
            Duration
          </label>
          <input
          {...register("duration")}
            type="number"
            id="text"
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Select */}
        <div>
          <label htmlFor="selectOption" className="block font-medium mb-1">
           Category
           </label>
          <select
          {...register("category")}
            id="selectOption"
            className="w-full border rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="1">One</option>
            <option value="2">Two</option>
            <option value="3">Three</option>
          </select>
        </div>

        {/* Submit button */}
        <button
          type="submit"
          className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default EditPage;
