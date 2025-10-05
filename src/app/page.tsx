"use client"
import styles from "./page.module.css";
import { useEffect, useState } from "react";
import SearchIcon from '@mui/icons-material/Search';
import CloudIcon from '@mui/icons-material/Cloud';
import DehazeIcon from '@mui/icons-material/Dehaze';
import VapeFreeOutlinedIcon from '@mui/icons-material/VapeFreeOutlined';
import SunnyIcon from '@mui/icons-material/Sunny';
import CloudySnowingIcon from '@mui/icons-material/CloudySnowing';

const weather_API_Key = process.env.NEXT_PUBLIC_WEATHER_API_KEY;

export default function Home() {
  const [city, setcity] = useState("Bharatpur");
  const [placeData, setPlaceData] = useState<any>(null);

  const currentTime = new Date().toLocaleDateString([], {
    hour: "2-digit",
    minute: "2-digit"
  })
  
  const getData = async () =>{
    // https://api.openweathermap.org/data/2.5/weather?q=Jaipur&appid=weather_API_Key

    if(city && city.length>0){
      try{
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${weather_API_Key}&units=metric`;
        const res = await fetch(url);
        const data = await res.json();
        console.log("get weather data", data.name);
        setPlaceData(data)
      }
      catch(err: any){
        console.error(err);
      }
    }
  }

  useEffect(() =>{
    getData();
  }, [])

  return (
    <>
    <div className={styles.outerdiv}>
      <h1 className={styles.text}>Today-Weather</h1>
      <div className={styles.searchBar}>
      <input className={styles.searchInput} type="search" placeholder="search city" onChange={(e)=>setcity(e.target.value)}/>
      <button className={styles.btn} onClick={() => getData()}><SearchIcon/></button>
      </div>

    {
      placeData && <div className={styles.row}>
        <div className={styles.section1}>
          <div className={styles.section11}>

            {
              placeData?.weather?.[0]?.main === 'Clouds'
              && <CloudIcon className={styles.weatherfilter}/> 
            }
            {
              placeData?.weather?.[0]?.main === 'Haze'
              && <DehazeIcon className={styles.weatherfilter}/> 
            }
            {
              placeData?.weather?.[0]?.main === 'Smoke'
              && <VapeFreeOutlinedIcon className={styles.weatherfilter}/> 
            }
            {
              placeData?.weather?.[0]?.main === 'Sunny'
              && <SunnyIcon className={styles.weatherfilter}/> 
            }
            {
              placeData?.weather?.[0]?.main === 'Snow'
              && <CloudySnowingIcon className={styles.weatherfilter}/> 
            }
          
            <p className={styles.temp}>{(placeData?.main.temp).toFixed(1)}<span> °C</span></p>
          </div>

          <div className={styles.section12}>
            <p className={styles.name}>{placeData?.name}</p>
            <p className={styles.name}>{placeData?.weather?.[0]?.main}</p>
          </div>
        </div>

        <div className={styles.timeDiv}>
          <p className={styles.Time}>{currentTime}</p>
        </div>
      </div>
    }

    {
    placeData && <div className={styles.row2}>
      <div className={styles.section2}>
        <p className={styles.section21}>Min. Temperature </p>
        <p className={styles.section22}>{(placeData?.main.temp_min).toFixed(1)}<span> °C</span></p>
      </div>
      <div className={styles.section2}>
        <p className={styles.section21}>Max. Temperature</p>
        <p className={styles.section22}>{(placeData?.main.temp_max).toFixed(1)}<span> °C</span></p>
      </div>
      <div className={styles.section2}>
        <p className={styles.section21}>Humidity</p>
        <p className={styles.section22}>{placeData?.main.humidity}</p>
      </div>
      <div className={styles.section2}>
        <p className={styles.section21}>Wind speed</p>
        <p className={styles.section22}>{placeData?.wind.speed}</p>
      </div>
      <div className={styles.section2}>
        <p className={styles.section21}>visibility</p>
        <p className={styles.section22}>{placeData?.visibility}</p>
      </div>
    </div>
    }
    </div>
    </>
  );
}
