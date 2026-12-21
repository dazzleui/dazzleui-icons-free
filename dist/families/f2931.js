import {createElement} from "react";
import {LinearMapsSearchAlt1} from "../icons/LinearMapsSearchAlt1.js";
const styles={linear:LinearMapsSearchAlt1};
function SearchAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SearchAlt1};
