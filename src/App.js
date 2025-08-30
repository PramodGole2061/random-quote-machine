import { useEffect, useState } from 'react';
import QuoteBox from './components/QuoteBox';

function App() {
  const[quote, setQuote] = useState([]);
  const[current,setCurrent] = useState(0);
  const[bgColor,setBgColor] = useState();

  const getRandomColor = ()=>{
    const colors = ['#16a085', '#27ae60', '#2c3e50', '#f39c12', '#e74c3c', '#9b59b6', '#FB6964', '#342224', '#472E32', '#BDBB99', '#77B1A9', '#73A857'];
    return colors[Math.floor(Math.random()*colors.length)];
  }

  const updateQuote = async() => {
    setCurrent(Math.floor(Math.random()*quote.length));
    setBgColor(getRandomColor());
    // document.body.style.backgroundColor = bgColor;
    console.log(current);
    }

    const fetchQuotes = async()=>{
      const url = "https://gist.githubusercontent.com/camperbot/5a022b72e96c4c9585c32bf6a75f62d9/raw/e3c6895ce42069f0ee7e991229064f167fe8ccdc/quotes.json";
      let data = await fetch(url)
      let parsedData = await data.json();
      console.log(parsedData);
      setQuote(parsedData.quotes)
      setCurrent(0);
    }

    useEffect(()=>{
      fetchQuotes();
    },[])
  return (
    <>
    <div className="container-fluid" style={{minHeight: '100vh',backgroundColor: bgColor, transition: 'background-color 2s ease'}}>
      <div className="d-flex align-items-center justify-content-center" style={{minHeight: '100vh'}}>
        {quote.length >0 && (
          <QuoteBox quote={quote[current].quote} author={quote[current].author} updateQuote={updateQuote} bgColor={bgColor}/>
        )}
      </div>  
    </div>
    {/* //minHeight : 100 vh means 100% height. it is compulsary for vetical center
    //which is align-items-center
    //justify-content-center is for horizontal
    //d-flex make the div flex container    */}
    </>
  );
}

export default App;
