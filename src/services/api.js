import axios from "axios";
export const api = axios.create({
    baseURL:'https://api.themoviedb.org/3/',
    headers:{
        accept: 'application/json', 
        Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI4MjYzMzkwNzI2NDhkMmM5NmQ3NDk5YjQzYjYzNzFiNSIsIm5iZiI6MTc2MjM4NDc1My45NDQsInN1YiI6IjY5MGJkYjcxZjlkMzk0MWEyMGY2ZDM3ZiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.O4GEbNN-79rVfb8RRgQfia5G-9mEnQp4iUfDUzYS-XM'
        
    }
})
export const postApi = axios.create({
  baseURL: "https://reqres.in/api/",
  headers: {
    "Content-Type": "application/json",
    accept: "application/json"
  }
});

