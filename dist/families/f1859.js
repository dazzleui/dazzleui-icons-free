import {createElement} from "react";
import {LinearArrowsEnter} from "../icons/LinearArrowsEnter.js";
const styles={linear:LinearArrowsEnter};
function Enter({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Enter};
