import {createElement} from "react";
import {LinearMapsSearchMinus} from "../icons/LinearMapsSearchMinus.js";
const styles={linear:LinearMapsSearchMinus};
function SearchMinus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SearchMinus};
