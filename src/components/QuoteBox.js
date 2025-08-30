import React from 'react'

export default function QuoteBox(props) {
  const{quote, author, updateQuote, bgColor} = props;

  return (
    <div id="quote-box" className={`bg-light border p-5 text-center`} style={{width: "550px",minHeight: "250px", color: bgColor, transition: 'background-color 2s ease'}}>
      <p id="text" className="card-text fs-3"><i className="fa fa-quote-left"/> {quote} </p>
      <p id="author" className="card-text text-end my-3">-{author}</p>
      <div className="d-flex justify-content-between mt-4">
        <a id="tweet-quote" href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(`"${quote}" - ${author}`)}`} target='_blank' rel='noopener noreferrer' className='btn' style={{backgroundColor: bgColor, color: "white"}}>
          <i className="fa fa-twitter" style={{fontSize: "35px"}}></i>
        </a>
        <button id="new-quote" onClick={updateQuote} className={`btn`} style={{backgroundColor: bgColor, color: "white"}}>New Quote</button>
      </div>
    </div>
  )
}
