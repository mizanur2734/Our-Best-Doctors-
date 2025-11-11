import { toast } from "react-toastify";
const getStoredCard = () => {
  const storedCardStar = localStorage.getItem("bookList");
  if (storedCardStar) {
    const storedBookData = JSON.parse(storedCardStar);
    return storedBookData;
  } else {
    return [];
  }
};

const addToStoredBd = (id) => {
  const storedBookData = getStoredCard();
  if (storedBookData.includes(id)) {
    toast("Appointment already scheduled for today!");
  } else {
    storedBookData.push(id);
    const data = JSON.stringify(storedBookData);
    localStorage.setItem("bookList", data);
  }
};

export const removeSingleCard = (id) => {
  const bookList = getStoredCard();
  console.log(bookList, id);
  const remainingSingleCard = bookList.filter(
    (cardId) => parseInt(cardId) !== id
  );
  localStorage.setItem("bookList", JSON.stringify(remainingSingleCard));
};

export { addToStoredBd, getStoredCard };
