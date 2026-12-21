const {createElement}=require("react");
const {LinearBusinessBook}=require("../icons/LinearBusinessBook.cjs");
const styles={linear:LinearBusinessBook};
function Book({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Book=Book;
