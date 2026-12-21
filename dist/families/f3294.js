import {createElement} from "react";
import {LinearTextFormattingList} from "../icons/LinearTextFormattingList.js";
const styles={linear:LinearTextFormattingList};
function List({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {List};
