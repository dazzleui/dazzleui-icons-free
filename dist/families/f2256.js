import {createElement} from "react";
import {LinearCommunicationMessageSquareShield} from "../icons/LinearCommunicationMessageSquareShield.js";
const styles={linear:LinearCommunicationMessageSquareShield};
function MessageSquareShield({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MessageSquareShield};
