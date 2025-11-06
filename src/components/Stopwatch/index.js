import './index.css'
import {Component} from 'react'

class Stopwatch extends Component {
  state = {seconds : 0, isRunning : false}

  componentWillUnmount() {
    clearInterval(this.intervalId)
  }

  start = () => {
    const {isRunning}  = this.state
    if(isRunning === false) {
      this.intervalId = setInterval(() => {
        this.setState(prevState => ({seconds : prevState.seconds + 1}))
      }, 1000)
    }
  }

  stop = () => {
    clearInterval(this.intervalId)
    this.setState({isRunning: false})
  }

  reset = () => {
    clearInterval(this.intervalId)
    this.setState({isRunning : false, seconds : 0})
  }
  
  getFormattedTime = () => {
    const {seconds} = this.state

    const minutes = Math.floor(seconds / 60);
    const secondsCount = Math.floor(seconds % 60);

    const formattedMinutes = minutes > 9 ? minutes : `0${minutes}`
    const formattedSeconds = secondsCount > 9 ? secondsCount : `0${secondsCount}`

    return `${formattedMinutes}:${formattedSeconds}`

  }

  render() {
    return (
      <div className="bg-container">
        <div className="stopwatch-card">
          <h1 className="heading">Stopwatch</h1>
          <div className="timer-card">
            <div className="image-timer-container">
              <img
                className="timer-image"
                src="https://assets.ccbp.in/frontend/react-js/stopwatch-timer.png"
                alt="stopwatch"
              />
              <p className="timer">Timer</p>
            </div>
            <h1 className="time-count">{this.getFormattedTime()}</h1>
            <div className="button-container">
              <button className="start-button" type="button" onClick={this.start}>
                Start
              </button>
              <button className="stop-button" type="button" onClick={this.stop}>
                Stop
              </button>
              <button className="reset-button" type="button" onClick={this.reset}>
                Reset
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default Stopwatch
