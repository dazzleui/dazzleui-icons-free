import {createElement} from "react";
import {LinearCommunicationMessageSquarePlus} from "../icons/LinearCommunicationMessageSquarePlus.js";
const styles={linear:LinearCommunicationMessageSquarePlus};
function MessageSquarePlus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MessageSquarePlus};
