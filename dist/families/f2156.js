import {createElement} from "react";
import {LinearCommunicationAtSign} from "../icons/LinearCommunicationAtSign.js";
const styles={linear:LinearCommunicationAtSign};
function AtSign({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {AtSign};
