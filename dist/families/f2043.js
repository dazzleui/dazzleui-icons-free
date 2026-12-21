import {createElement} from "react";
import {LinearBusinessReciept} from "../icons/LinearBusinessReciept.js";
const styles={linear:LinearBusinessReciept};
function Reciept({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Reciept};
