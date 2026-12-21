import {createElement} from "react";
import {LinearCommunicationMessageSquareArrowDown} from "../icons/LinearCommunicationMessageSquareArrowDown.js";
const styles={linear:LinearCommunicationMessageSquareArrowDown};
function MessageSquareArrowDown({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MessageSquareArrowDown};
