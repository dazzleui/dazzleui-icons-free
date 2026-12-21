import {createElement} from "react";
import {LinearCommunicationMessageSquarePencil} from "../icons/LinearCommunicationMessageSquarePencil.js";
const styles={linear:LinearCommunicationMessageSquarePencil};
function MessageSquarePencil({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MessageSquarePencil};
