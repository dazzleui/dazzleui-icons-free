import {createElement} from "react";
import {LinearArrowsForward} from "../icons/LinearArrowsForward.js";
const styles={linear:LinearArrowsForward};
function Forward({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Forward};
