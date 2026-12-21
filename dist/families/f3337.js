import {createElement} from "react";
import {LinearTimeBellAlt1} from "../icons/LinearTimeBellAlt1.js";
const styles={linear:LinearTimeBellAlt1};
function BellAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {BellAlt1};
