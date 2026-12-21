import {createElement} from "react";
import {LinearTextFormattingListUlAlt1} from "../icons/LinearTextFormattingListUlAlt1.js";
const styles={linear:LinearTextFormattingListUlAlt1};
function ListUlAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ListUlAlt1};
