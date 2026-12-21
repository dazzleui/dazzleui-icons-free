import {createElement} from "react";
import {LinearCommunicationMessageSquareCheck} from "../icons/LinearCommunicationMessageSquareCheck.js";
const styles={linear:LinearCommunicationMessageSquareCheck};
function MessageSquareCheck({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MessageSquareCheck};
