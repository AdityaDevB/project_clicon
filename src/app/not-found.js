export default function NotFound(){
    return(
        <>
            <div style={{ height: '600px', display: 'flex',justifyContent: 'center', alignItems: 'center}'}}>
                <img src="/error.png" />
                
            </div>
            <div style ={{ alignItems: 'centre' , justifyContent: 'center', display: 'flex'}}>
                <p>
                    Something went wrong.  It’s look that your requested could not be found. 
                       
                </p>
                <p> It’s look like the link is broken or the page is removed.</p>
            </div>
        </>
    )
}