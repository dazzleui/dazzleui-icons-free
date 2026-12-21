import {createElement} from "react";
import {LinearBusinessHandshake} from "../icons/LinearBusinessHandshake.js";
const styles={linear:LinearBusinessHandshake};
function Handshake({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Handshake};
