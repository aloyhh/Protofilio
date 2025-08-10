import './style.css'

export default function Section(){
    return(
        <>
        <div className="Section">
            <div className="left-section">
                <h1 className='title'>Ali is a <span>front-end <br/> developer</span></h1>
                <p>He crafts responsive websites where technologies meet <br/> creativity</p>
                <button >Contact me!!</button>
            </div>
            <div className="right-section">
                <div className="avatar-container">
                    <div className="avatar">👨‍💻</div>
                </div>
                <div className="small-box">Currently working on <span className='span1'>Portfolio</span></div>
            </div>
           
        </div>
            
        </>
    )
}