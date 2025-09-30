import React from 'react'
import Button from '../Button';
import Ipnr from '../Calculator/Ipn';

class Work extends React.Component {
  state = {date: new Date(), locale: "bn-BD"};
  

  tick(){
    this.setState({date: new Date()})
  } 

  handleClick = (locale) => {
    this.setState({locale,})  
  }

  componentDidMount(){
    setInterval(() => {
      this.tick();
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.tick());
  }
  render() {
    const {date, locale} = this.state;

    
    return (
      <div>
      <h1 className='heading'>
        <span className='span'>
          {date.toLocaleTimeString(locale)}
        </span>
      </h1>
        {locale === "bn-BD" ? <Button change={this.handleClick} locale= "en-US" show= {true}>
    Click Here
  </Button> : <Button change={this.handleClick} locale= "bn-BD" show= {false}>
    Click Here
  </Button>}
  <span>
    <Ipnr />
  </span>
      </div>
    )
  }
}

export default Work

