import { useState } from 'react';
import './App.css';
function BookDisplay({ bookItem, copies, onCopiesUpdate }) {
  const updateCopies = (newCopies) => {
    onCopiesUpdate(bookItem.isbn, newCopies);
  };
  return (
    <div className="book-card">
      <img 
        src={bookItem.cover} 
        alt={bookItem.title}
        className="book-cover"
      />
      <h3>{bookItem.title}</h3>
      <p>{bookItem.cost} ₽</p>
    
      {copies === 0 ? (
        <button onClick={() => updateCopies(1)}>Добавить в корзину</button>
      ) : (
        <div className="counter-buttons">
          <button onClick={() => updateCopies(copies - 1)}>-</button>
          <span>{copies}</span>
          <button onClick={() => updateCopies(copies + 1)}>+</button>
        </div>
      )}
    </div>
  );
}
function ShoppingBag({ bagContents, bookCollection, onEmptyBag }) {
  const finalSum = bagContents.reduce((total, content) => {
    const book = bookCollection.find(b => b.isbn === content.isbn);
    return total + (book?.cost || 0) * content.amount;
  }, 0);
  return (
    <div className="shopping-bag">
      <h2>Моя корзинка ({bagContents.reduce((total, content) => total + content.amount, 0)})</h2>
      
      {bagContents.length === 0 ? (
        <p>Корзина пустая</p>
      ) : (
        <>
          {bagContents.map(content => {
            const book = bookCollection.find(b => b.isbn === content.isbn);
            return (
              <div key={content.isbn} className="bag-item">
                <span className="item-title">{book?.title}</span>
                <span className="item-price">{content.amount} * {book?.cost} ₽</span>
              </div>
            );
          })}
          <div className="total-sum">
            <strong>Всего: {finalSum} ₽</strong>
          </div>
          
          <button onClick={onEmptyBag} className="empty-bag-btn">Очистить корзину</button>
        </>
      )}
    </div>
  );
}
function App() {
  const [readingList, setReadingList] = useState([]);
  
  const library = [
    {
      isbn: 1,
      title: "Парни из Манчестера часть 1",
      cost: 799,
      cover: "https://cdn1.ozone.ru/s3/multimedia-1-v/7119935347.jpg"
    },
    {
      isbn: 2,
      title: "Парни из Манчестера часть 2",
      cost: 699,
      cover: "https://cdn1.ozone.ru/s3/multimedia-1-j/7048579339.jpg"
    },
    {
      isbn: 3,
      title: "Парни из Манчестера часть 3",
      cost: 899,
      cover: "https://avatars.mds.yandex.net/get-mpic/5236734/2a00000195ccae3ceceef49a2dd003cf8629/orig"
    },
    {
      isbn: 4,
      title: "Парни из Манчестера часть 4",
      cost: 899,
      cover: "https://cdn1.ozone.ru/s3/multimedia-1-7/7373008015.jpg"
    },
  ];

  const handleCopiesUpdate = (bookIsbn, amount) => {
    setReadingList(prev => {
      const updatedList = amount === 0 
        ? prev.filter(item => item.isbn !== bookIsbn)
        : [...prev.filter(item => item.isbn !== bookIsbn), { isbn: bookIsbn, amount }];
      
      return updatedList.filter(item => item.amount > 0);
    });
  };

  const clearReadingList = () => {
    setReadingList([]);
  };

  const getBookAmount = (bookIsbn) => {
    const listItem = readingList.find(item => item.isbn === bookIsbn);
    return listItem ? listItem.amount : 0;
  };
  return (
    <div className="App">
      <h1>Читайка от Dasyaligo</h1>
      <div className="main-layout">
        <ShoppingBag 
          bagContents={readingList} 
          bookCollection={library} 
          onEmptyBag={clearReadingList}
        />
        <div className="books-section">
          <div className="books-grid">
            {library.map(book => (
              <BookDisplay 
                key={book.isbn} 
                bookItem={book}
                copies={getBookAmount(book.isbn)}
                onCopiesUpdate={handleCopiesUpdate}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;