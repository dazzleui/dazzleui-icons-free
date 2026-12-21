import {createElement} from "react";
import {LinearCodingTerminal} from "../icons/LinearCodingTerminal.js";
const styles={linear:LinearCodingTerminal};
function Terminal({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Terminal};
