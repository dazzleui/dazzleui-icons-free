import {createElement} from "react";
import {LinearCommunicationMessageSquareArrowUp} from "../icons/LinearCommunicationMessageSquareArrowUp.js";
const styles={linear:LinearCommunicationMessageSquareArrowUp};
function MessageSquareArrowUp({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MessageSquareArrowUp};
