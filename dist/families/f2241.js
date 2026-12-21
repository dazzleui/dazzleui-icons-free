import {createElement} from "react";
import {LinearCommunicationMessageSquareExclamation} from "../icons/LinearCommunicationMessageSquareExclamation.js";
const styles={linear:LinearCommunicationMessageSquareExclamation};
function MessageSquareExclamation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MessageSquareExclamation};
