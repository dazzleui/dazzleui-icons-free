import {createElement} from "react";
import {LinearArrowsSort} from "../icons/LinearArrowsSort.js";
const styles={linear:LinearArrowsSort};
function Sort({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Sort};
