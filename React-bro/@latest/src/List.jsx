import propTypes from 'prop-types'

function List(props) {

  const category = props.category;

  const itemList = props.items;

  const listItems = itemList.map(item => <li key={item.id}>{item.name}: &nbsp; <b>{item.calories}</b></li>) 
  
  return (
    <>
    <h3>{category}</h3>
    <ul>{listItems}</ul>
    </>
  );
}

/*
const fruits = [{id: 1, name: "apple", calories: 95}, 
                  {id: 2, name: "orange", calories: 45}, 
                  {id: 3, name: "banana", calories: 105},   
                  {id: 4, name: "coconut", calories: 159}, 
                  {id: 5, name: "pineapple", calories: 37}];

  fruits.sort((a,b) => a.calories - b.calories); // numeric

  const vegetables = [{id: 6, name: "potatoes", calories: 110}, 
                      {id: 7, name: "celery", calories: 15}, 
                      {id: 8, name: "carrots", calories: 25}, 
                      {id: 9, name: "corn", calories: 63}, 
                      {id: 10, name: "broccoli", calories: 50}];

  vegetables.sort((a,b) => a.calories - b.calories); // numeric


     <>
    {fruits.length > 0 && <List items={fruits} category="fruit"/>}
    {vegetables.length > 0 && <List items={vegetables} category="vegetable"/>}
    </>

*/

List.propTypes = {
  category: propTypes.string,
  items: propTypes.arrayOf(propTypes.shape({  id: propTypes.number,
                                              name: propTypes.string,
                                              calories: propTypes.number})),

}
List.defaultProps = {
  category: "Category",
  items: []
}

export default List 