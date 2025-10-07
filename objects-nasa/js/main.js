//The user will enter a date. Use that date to get the NASA picture of the day from that date! https://api.nasa.gov/
document.querySelector('input').value
const apiKey = 'jmAqJOmUYN71hoeNj6ZxihuvmuoAwMURlgTdzd8q'

document.querySelector('button').addEventListener('click', getSpacePic)


function getSpacePic(){
    let input = document.querySelector('input').value 
    let inputText = document.querySelector('input').value
    const url = `https://api.nasa.gov/planetary/apod?api_key=${apiKey}&date=${input}`

    fetch(url)
        .then(res => res.json()) //parse response as JSON
        .then(data => {
            console.log(data)
            document.querySelector('h2').innerText = data.title
            
            if(data.media_type === 'other') {
                document.querySelector('video').src = data.hdurl
            } else if (data.media_type === 'image') {
                document.querySelector('img').src = data.hdurl
            }

            document.querySelector('h3').innerText = data.explanation
        })

}
