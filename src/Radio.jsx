import React, { useEffect, useState } from "react"
import { RadioBrowserApi } from "radio-browser-api"
import AudioPlayer from "react-h5-audio-player"
import "react-h5-audio-player/lib/styles.css"
import img from "./radio-cassette-gd2eb80778_1280.png"
//installed the api radio palyer and react acudio h5 and also we are using bootstrap and we copy the first link and paste it in aindex.html
//before the title
//WE ARE GOING TO USE BOOTSTRAP GRID AND BOOTSTRAP CARD
export default function Radio() {
  const [stations, setStations] = useState()
  const [stationType, setstationType] = useState("all")

  useEffect(() => {
    setupApi(stationType).then(data => {
      setStations(data)
    })
  }, [stationType])

  const setupApi = async stationType => {
    const api = new RadioBrowserApi(fetch.bind(window), "Radio")

    const stations = await api
      .searchStations({
        language: "english",
        tag: stationType,
        limit: 32,
      })
      .then(data => {
        return data
      })

    return stations
  }

  const types = [
    "all",
    "classical",
    "country",
    "dance",
    "disco",
    "house",
    "jazz",
    "pop",
    "rap",
    "retro",
    "rock",
  ]

  const setImage = event => {
    event.target.src = img
  }

  return (
    <div>
      <div>
        {types.map((type, index) => (
          <span
            key={index}
            className={stationType === type ? "selected" : ""}
            onClick={() => setstationType(type)}
          >
            <button className="btn ">{type}</button>
          </span>
        ))}
      </div>
      <div >
        <div className="row" >
          {
            stations && stations.map((station, index) => {

              return (
                <div className="col col-lg-3 col-md-6 col-sm-12" key={index}>
                  <div className="card" >
                    <img style={{ width: 80, height: 80 }}
                      className="card-image-top"
                      src={station.favicon}
                      alt="station logo"
                      onError={setImage}
                    />
                    <div className="card-header"><h6>{station.name}</h6></div>

                    
                      <AudioPlayer
                        className="player"
                        src={station.urlResolved}
                        showJumpControls={false}
                        layout="stacked"
                        customProgressBarSection={[]}
                        customControlsSection={["MAIN_CONTROLS", "VOLUME_CONTROLS"]}
                        autoPlayAfterSrcChange={false}
                      />
                  </div>
                </div>
              )

            })
          }
        </div>
      </div>
    </div>
  )
}