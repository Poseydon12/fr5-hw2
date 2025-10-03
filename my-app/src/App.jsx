import './App.css'
import { Greeting } from './components/Greeting'
import { Message } from './components/Message'
import { Button } from './components/Button'


function App() {
  const name = "Ім'я Користувача";
  const welcomeText = "Ласкаво просимо до нашого сайту!";
  const imageSrc = "https://source.unsplash.com/random/800x400/?nature";
  const imageAlt = "Красиве зображення природи";
  const favoriteSite = {
    siteName: "Google",
    url: "https://www.google.com/"
  };

  const num1 = 10;
  const num2 = 20;
  const sum = num1 + num2;
  const colors = ["Червоний", "Синій", "Зелений"];
  const messageText = "Це тестове повідомлення.";
  const handleButtonClick = () => {
    console.log("Кнопка натиснута!");
  };

  return (
      <div className="App">
      <Greeting name={name} />
      <p>{welcomeText}</p>
      <img src={imageSrc} alt={imageAlt} style={{ width: '400px', height: 'auto' }} />
      <p>Моє улюблене посилання: <a href={favoriteSite.url} target="_blank" rel="noopener noreferrer">{favoriteSite.siteName}</a></p>
      <p>Сума чисел {num1} + {num2} = {sum}</p>
      <h2>Список кольорів:</h2>
      <ul>
        {colors.map((color, index) => (
          <li key={index}>{color}</li>
        ))}
        </ul>
      <Message text={messageText} />
      <Button onClick={handleButtonClick} />
      </div>
  )
}

export default App
